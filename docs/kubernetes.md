# Kubernetes (local, Minikube)

Kubernetes is used here for local infrastructure practice and testing. The public site runs on
GitHub Pages, which serves static files and does not run Kubernetes workloads.

## Resources and why each exists

| File              | Resource   | Why it is needed                                                         |
| ----------------- | ---------- | ------------------------------------------------------------------------ |
| `namespace.yaml`  | Namespace  | Isolates the app's resources from everything else in the cluster         |
| `deployment.yaml` | Deployment | Keeps 2 Pods running, manages a ReplicaSet, performs rolling updates     |
| `service.yaml`    | Service    | Stable address that load-balances across Ready Pods (NodePort 30080)     |
| `ingress.yaml`    | Ingress    | Optional. Needs `minikube addons enable ingress`. Not applied by default |

Consistency: image `eron-portfolio:1.0.0`, label `app.kubernetes.io/name: eron-portfolio` in the
selector and Pod template, container port `8080` (named `http`) matching `nginx.conf`, and
Service `targetPort: http`.

## Walkthrough

A dedicated Minikube profile (`-p eron-portfolio`) keeps this cluster separate from any other.

```powershell
docker version                                      # Docker Desktop must be running
minikube start -p eron-portfolio --driver=docker --cpus=2 --memory=2048
minikube status -p eron-portfolio
kubectl get nodes

docker build -t eron-portfolio:1.0.0 .
minikube -p eron-portfolio image load eron-portfolio:1.0.0   # no registry needed

kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/deployment.yaml -f kubernetes/service.yaml
kubectl rollout status deployment/eron-portfolio -n eron-portfolio
kubectl get all -n eron-portfolio
kubectl get rs -n eron-portfolio

kubectl port-forward -n eron-portfolio service/eron-portfolio 8081:8080   # http://localhost:8081
```

Operations:

```powershell
kubectl scale deployment/eron-portfolio --replicas=3 -n eron-portfolio
docker tag eron-portfolio:1.0.0 eron-portfolio:1.0.1
minikube -p eron-portfolio image load eron-portfolio:1.0.1
kubectl set image deployment/eron-portfolio web=eron-portfolio:1.0.1 -n eron-portfolio
kubectl rollout history deployment/eron-portfolio -n eron-portfolio
kubectl rollout undo deployment/eron-portfolio -n eron-portfolio
kubectl delete pod <pod-name> -n eron-portfolio        # self-healing: a replacement appears
kubectl logs deploy/eron-portfolio -n eron-portfolio
kubectl get events -n eron-portfolio --sort-by=.lastTimestamp
```

## Troubleshooting

| Symptom                             | Likely cause and fix                                                              |
| ----------------------------------- | --------------------------------------------------------------------------------- |
| `ErrImagePull` / `ImagePullBackOff` | Image not loaded into Minikube. Run `minikube -p eron-portfolio image load ...`   |
| Pod `Running` but `0/1` Ready       | Readiness probe failing. `kubectl describe pod` and check `/healthz` and the port |
| `CrashLoopBackOff`                  | `kubectl logs <pod>`; confirm the read-only filesystem has the `/tmp` volume      |
| kubectl talks to the wrong cluster  | `kubectl config use-context <name>`; Minikube switches the context when it starts |
| Version skew warning                | kubectl should be within one minor version of the cluster                         |

## Cleanup

```powershell
kubectl delete namespace eron-portfolio        # removes everything inside it
minikube stop -p eron-portfolio                # keeps the cluster, frees CPU and memory
minikube delete -p eron-portfolio              # removes only this profile
```
