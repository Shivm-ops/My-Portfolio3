window.portfolioData = {
  about: {
    name:  "Shivam Patil",
    role:  "DevOps Engineer",
    bio:   "I specialize in automating infrastructure, optimizing CI/CD pipelines, and ensuring high availability and scalability of modern cloud applications. Passionate about bridging the gap between development and operations through automation and best practices.",
    facts: ["DevOps Enthusiast", "Infrastructure as Code", "CI/CD Implementation", "Automation Focused"],
    links: [
      { label: "GitHub",     url: "https://github.com/shivam-patil", type: "primary"   },
      { label: "Portfolio",  url: "#",                  type: "secondary"  },
      { label: "Resume PDF", url: "#",                  type: "secondary"  },
    ],
  },

  projects: [
    {
      name: "AutoDeploy Cloud",
      desc: "An automated multi-cloud deployment engine using Terraform and Jenkins with real-time monitoring.",
      tech: ["Docker", "Terraform", "Jenkins", "AWS"],
    },
    {
      name: "KubeMonitor",
      desc: "Robust Kubernetes cluster monitoring setup using Prometheus and Grafana with automated alerting.",
      tech: ["Kubernetes", "Prometheus", "Grafana", "Linux"],
    },
    {
      name: "SecurityArmor",
      desc: "DevSecOps pipeline integration with automated vulnerability scanning and compliance checks.",
      tech: ["Python", "SonarQube", "OWASP ZAP", "Ansible"],
    },
    {
      name: "MetricStream",
      desc: "Log aggregation and analysis dashboard built with ELK stack for high-throughput microservices.",
      tech: ["Elasticsearch", "Logstash", "Kibana", "Bash"],
    },
  ],

  skills: {
    frontend: ["Bash Scripting", "Python", "Infrastructure as Code", "Linux Administration", "Version Control (Git)", "Networking"],
    backend:  ["Docker", "Kubernetes", "AWS / Azure", "CI/CD Pipelines", "Terraform / Ansible", "Monitoring (Prometheus)"],
    tools:    ["Jenkins / GitHub Actions", "Nginx", "MongoDB / PostgreSQL", "Security Auditing", "Shell Scripting", "Configuration Management"],
  },

  contact: {
    email:     "shivampatil2309@gmail.com",
    mobile:    "7499404640",
    github:    "github.com/shivam-patil",
    linkedin:  "linkedin.com/in/shivam-patil",
    twitter:   "@shivam_devops",
    location:  "India",
    available: true,
  },
};
