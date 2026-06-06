export default {
  title: 'Alto9',
  description: 'Open Source DevOps Tools for Kubernetes',
  base: '/',
  
  themeConfig: {
    logo: '/logo.svg',
    
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Forge', link: '/forge/' },
      { 
        text: 'Kube9 Ecosystem', 
        items: [
          { text: 'Overview', link: '/kube9/' },
          { text: 'VS Code Extension', link: '/kube9/vscode' },
          { text: 'Operator', link: '/kube9/operator' },
          { text: 'Desktop (AI)', link: '/kube9/desktop' }
        ]
      },
      { text: 'GitHub', link: 'https://github.com/alto9' }
    ],

    sidebar: {
      '/forge/': [
        {
          text: 'Forge',
          items: [
            { text: 'Overview', link: '/forge/' },
            { text: 'Agent Workflow', link: '/forge/workflow' }
          ]
        }
      ],
      
      '/kube9/': [
        {
          text: 'Kube9 Ecosystem',
          items: [
            { text: 'Overview', link: '/kube9/' },
            { text: 'VS Code Extension', link: '/kube9/vscode' },
            { text: 'Operator', link: '/kube9/operator' },
            { text: 'Desktop (AI)', link: '/kube9/desktop' }
          ]
        },
        {
          text: 'VS Code features',
          items: [
            { text: 'Cluster manager', link: '/kube9/features/cluster-manager/' },
            { text: 'Pod logs viewer', link: '/kube9/features/pod-logs/' },
            { text: 'Events viewer', link: '/kube9/features/events-viewer/' },
            { text: 'Argo CD applications', link: '/kube9/features/argocd-application/' },
            { text: 'Describe views', link: '/kube9/features/describe-view/' },
            { text: 'YAML editor', link: '/kube9/features/yaml-editor/' }
          ]
        },
        {
          text: 'Resource guides',
          items: [
            { text: 'Pods', link: '/kube9/resources/pods/' },
            { text: 'Deployments', link: '/kube9/resources/deployments/' },
            { text: 'Services', link: '/kube9/resources/services/' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/alto9' }
    ],

    footer: {
      message: 'MIT License',
      copyright: 'Copyright © 2024 Alto9'
    },

    search: {
      provider: 'local'
    }
  }
}

