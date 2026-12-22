const portfolio = {
  name: "Gabriel Conceição",
  role: "Desenvolvedor Full Stack",
  introduction:
    "Sou um desenvolvedor entusiasta por tecnologia, sempre em busca de aprendizados e novos desafios.",
  education: [
    {
      course: "Ciência da Computação",
      institution: "Centro Universitário de Jaguariúna (UniFAJ)",
      period: "2022 — 2025",
      description: 
      "Desenvolvi um Trabalho de Conclusão de Curso (TCC) sobre a Arquitetura Limpa com Microsserviços, implementei um sistema de delivery com 3 serviços independentes (cliente, pedido e pagamento), utilizando Java 17, Spring Boot 3.4.5, Docker, PostgreSQL e RabbitMQ. Apliquei os princípios de Clean Architecture, comunicação assíncrona e deploy com Docker Compose, resultando em um tempo médio de resposta de 1,5s nas APIs RESTful no Postman. Nota: 9,5.",
    },
  ],
  experience: [
    {
      job: "Estagiário em Desenvolvimento de Aplicações",
      seniority: "Estágio",
      company: "IBM",
      period: "03/10/2022 - 30/09/2024",
      city: "Hortolândia, SP",
      description: `
      Concluí trilha intensiva em Application Developer Java & Web Technologies, abrangendo o ciclo de desenvolvimento de software (SDLC) e desenvolvimento de aplicações práticas em Java 11 (Java EE 8, Servlets, JSP, Spring Framework/Spring Boot, JDBC, APIs RESTful, injeção de dependência), fundamentos web (TypeScript/HTML/CSS/JavaScript), Design Patterns, POO, testes unitários e de integração (JUnit e Mockito). 
      Integrei uma equipe de 5 pessoas em um portal interno de gestão de matrículas de estagiários, compreendendo sua arquitetura e estrutura do código-fonte.
      Analisei o fluxo de comunicação entre back-end e front-end do portal, tendo contato com tecnologias como Java 17, Spring Boot 3, banco de dados relacional PostgreSQL, Angular 13, TypeScript e as bibliotecas Angular Material e Carbon Design System.
      Realizei pesquisas na documentação de Design System oficial da IBM com foco na resolução de problemas para compreender seus componentes e padrões de interface.
      Atuei em ambiente ágil Scrum e utilizei Git para gerenciamento de código-fonte, realizando a clonagem de repositório, criação e troca de branches para rodar e testar o projeto localmente, acompanhando pull requests, merges e colaboração em equipe.
      `
    }
  ],
  projects: [
    {
      name: "Sistema de Delivery",
      description: "Sistema de delivery com microsserviços, utilizando Java 17, Spring Boot 3.4.5, Docker, PostgreSQL e RabbitMQ.",
      stack: ["Java", "Spring Boot", "Docker", "PostgreSQL", "RabbitMQ"],
      repository: "https://github.com/gameplaybiel/sistema_delivery",
      demo: "",
    },
    {
      name: "Budgeting",
      description:
        "Desenvolvi uma API inteligente para Reconhecimento de Fala com Inteligência Artificial utilizando Java 25, Spring Boot 4.1.1 e Spring AI.",
      stack: ["Java", "Spring Boot", "Spring AI"],
      repository: "https://github.com/gameplaybiel/budgeting",
      demo: "",
    },
    {
      name: "Projeto Final IBM Bob",
      description:
        "Ferramenta CLI de exploração de trilhas de aprendizagem para Backend com Java, com servidor MCP integrado, utilizando Node.js e TypeScript.",
      stack: ["Node.js", "TypeScript", "Vitest", "MCP"],
      repository: "https://github.com/gameplaybiel/projeto-final-ibm-bob",
      demo: "",
    },
    {
      name: "Agent",
      description: "Desenvolvi um agente de IA em Python para automatizar o fluxo de tarefas e interagir com API do Trello.",
      stack: ["Python", "ADK (Agent Development Kit)", "Google AI Studio", "Trello"],
      repository: "https://github.com/gameplaybiel/Agent",
      demo: "",
    },
    {
      name: "Task Manager",
      description: "Aplicação de gerenciamento de tarefas em Full Stack, utilizando .NET 10 e Angular 17.",
      stack: [".NET 10", "C#", "Entity Framework Core", "SQL Server", "ORM", "Swagger", "Angular 17", "Material UI"],
      repository: "https://github.com/gameplaybiel/task-manager-fullstack",
      demo: "",
    },
    {
      name: "DevBook",
      description: "Uma aplicação de rede social que as publicações que contenham apenas em texto, utilizando Go e Golang.",
      stack: ["Golang", "Go", "MySQL", "HTML", "CSS (Bootstrap)", "JavaScript (jQuery)", "JWT"],
      repository: "https://github.com/gameplaybiel/devbook",
      demo: "",
    }
  ],
  skills:[
  {
    name: "Back-end",
    items: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "Node.js",
      "Python",
      "Go",
      "APIs RESTful",
    ],
  },
  {
    name: "Arquitetura e boas práticas",
    items: [
      "Clean Architecture",
      "Clean Code",
      "Hexagonal Architecture",
      "Domain-Driven Design",
      "Design Patterns",
      "Microsserviços",
      "POO",
    ],
  },
  {
    name: "Banco de dados relacionais e não relacionais",
    items: [
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "SQL Server",
      "MongoDB",
    ],
  },
  {
    name: "Front-end",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Angular",
    ],
  },
  {
    name: "DevOps, Cloud e ferramentas",
    items: [
      "Docker",
      "Kubernetes",
      "AWS",
      "Git",
      "GitHub",
      "GitLab",
      "GitHub Actions",
      "CI/CD",
      "Maven",
      "Gradle",
      "JWT",
      "OAuth 2.0",
      "Postman",
      "Insomnia"
    ],
  },
  {
    name: "Testes de software",
    items: [
      "JUnit",
      "Mockito",
      "Testes unitários",
      "Testes de integração",
      "TDD",
      "BDD",
    ],
  },
  {
    name: "Mensageria e integração",
    items: [
      "RabbitMQ",
      "Apache Kafka",
      "Swagger/OpenAPI",
    ],
  },
  {
    name: "Metodologias ágeis",
    items: [
      "Scrum", 
      "Kanban",
      "Jira",
      "Bitbucket",
      "Azure DevOps",
      "Revisões de código (Code Review)"
    ]
  },
  {
    name: "Inteligência artificial",
    items: [
      "IA Generativa",
      "Machine Learning",
      "LLM",
      "NLP",
      "Microsoft Copilot",
      "ChatGPT",
      "Claude Code",
      "Google Gemini",
      "GitHub Copilot",
    ]
  }
],
  email: "gabrielconceicao569@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/gameplaybiel" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/gabrielconceicao18/" },
  ],
};

export default portfolio;