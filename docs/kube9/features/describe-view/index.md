# Describe views

Graphical `kubectl describe`-style panels for Kubernetes resources, rendered as VS Code webviews.

## Open a describe view

1. Right-click a supported resource in the **Kube9** cluster tree.
2. Choose **Describe** (or click the resource when describe is the default action).
3. Review structured sections for status, spec highlights, events, and related metadata.

Supported kinds expand over releases (Pods, Deployments, Services, Secrets, ConfigMaps, PVCs, PVs, StorageClasses, Nodes, CronJobs, DaemonSets, StatefulSets, and others—see the extension README for the current list).

## Form and YAML

Many resources also offer **Form** and **YAML** tabs in the same webview for quick edits alongside read-only describe sections.

## Privacy

Describe output is fetched through your kubeconfig. Secret values may be masked or omitted per kind; nothing is sent to Alto9 servers.

## Related

- [Kube9 VS Code Extension](/kube9/vscode)
- [YAML editor](/kube9/features/yaml-editor/)
- [Report an issue](https://github.com/alto9/kube9-vscode/issues)
