import type { Experience } from './types';
import { t2 } from './text';

export const experience: Experience[] = [
  {
    when: t2('Aug 2024 – now', 'ago 2024 – hoje'),
    role: 'Software Engineer',
    tag: 'React, TypeScript, Node.js',
    where: t2('CESAR · full-time · hybrid', 'CESAR · tempo integral · híbrido'),
    points: [
      t2('Built from scratch an AI-integrated web app with real-time predictive charts that support business decisions.', 'Construí do zero uma aplicação web integrada a IA, com gráficos preditivos em tempo real para apoiar decisões de negócio.'),
      t2('Developed React components for enterprise Mendix apps with large datasets, improving navigation and filtering.', 'Desenvolvi componentes React para aplicações Mendix corporativas com grande volume de dados, melhorando a navegação e os filtros.'),
      t2('Built reusable UI components with React, TypeScript and Vite, cutting duplicated code and speeding up delivery.', 'Criei componentes de UI reutilizáveis com React, TypeScript e Vite, reduzindo código duplicado e acelerando entregas.'),
      t2('Integrated REST APIs and application state in an agile team, with Jira and GitLab.', 'Integrei APIs REST e estado da aplicação num time ágil, com Jira e GitLab.'),
    ],
  },
  {
    when: t2('Aug 2022 – Aug 2024', 'ago 2022 – ago 2024'),
    role: 'Software Engineering Intern',
    tag: 'Android, Java, Kotlin',
    where: t2('CESAR · internship', 'CESAR · estágio'),
    points: [
      t2('Developed and maintained embedded Android framework components at the operating-system level.', 'Desenvolvi e mantive componentes do framework Android embarcado, no nível do sistema operacional.'),
      t2('Shipped changes through Gerrit code review, following the platform’s quality standards.', 'Entreguei mudanças por revisão de código no Gerrit, seguindo os padrões de qualidade da plataforma.'),
    ],
  },
  {
    when: '2026 – 2027',
    role: 'Web Academy',
    tag: t2('full-stack training', 'capacitação full stack'),
    where: t2('IComp/UFAM in partnership with Motorola', 'IComp/UFAM em parceria com a Motorola'),
    points: [
      t2('Hands-on training in HTML, CSS, JavaScript, TypeScript, Node.js, Express, React, databases, REST APIs, containers, testing and continuous deployment, ending with a guided project.', 'Formação prática em HTML, CSS, JavaScript, TypeScript, Node.js, Express, React, bancos de dados, APIs REST, contêineres, testes e deploy contínuo, com um projeto guiado no fim.'),
    ],
  },
  {
    when: t2('graduated 2026', 'concluído em 2026'),
    role: t2('Computer Engineering', 'Engenharia da Computação'),
    where: t2('Federal University of Amazonas (UFAM)', 'Universidade Federal do Amazonas (UFAM)'),
    points: [],
  },
];
