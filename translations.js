const translations = {
    en: {
        nav: {
            home: "Home",
            about: "About",
            skills: "Skills",
            experience: "Experience",
            services: "Services",
            contact: "Contact"
        },
        hero: {
            greeting: "Hello, I'm",
            name: "Dmitrii Mihailov",
            role: "Programmer Analyst",
            description: "Passionate developer with expertise in full-stack development, data analysis, and modern software architecture. Transforming ideas into elegant solutions.",
            contactBtn: "Get In Touch",
            downloadBtn: "Download CV"
        },
        codeWindow: {
            line1: `<span class="keyword">class</span> <span class="class">Developer</span> {`,
            line2: `  <span class="keyword">constructor</span>() {`,
            line3: `    <span class="keyword">this</span>.name = <span class="string">"Dmitrii Mihailov"</span>;`,
            line4: `    <span class="keyword">this</span>.skills = [<span class="string">"Java"</span>, <span class="string">"Python"</span>, <span class="string">"C#"</span>];`,
            line5: `    <span class="keyword">this</span>.passion = <span class="string">"Problem Solving"</span>;`,
            line6: `  }`,
            line7: ``,
            line8: `  <span class="function">buildSolutions</span>() {`,
            line9: `    <span class="keyword">return</span> <span class="string">"Elegant & Efficient"</span>;`,
            line10: `  }`,
            line11: `}`
        },
        about: {
            title: "About Me",
            paragraph1: "Beginner developer analyst passionate about API development and data analysis. With training in object-oriented programming (Java, Python, C#) and solid experience in technology project management, I seek to contribute to innovative initiatives focused on automation and data-driven decision making.",
            paragraph2: "My diverse background, from medicine to logistics, has equipped me with unique skills in communication, leadership, and problem-solving. This multidisciplinary experience allows me to approach technical challenges from different perspectives and find creative solutions."
        },
        skills: {
            title: "Technical Skills",
            categories: {
                languages: {
                    title: "Programming Languages",
                    items: ["Java", "Python", "C#", "JavaScript", "APEX"]
                },
                frameworks: {
                    title: "Frameworks & Libraries",
                    items: ["Jakarta EE", "ASP.Net Core MVC", "Flask/FastAPI", "Node.js/Express", "Bootstrap"]
                },
                databases: {
                    title: "Databases",
                    items: ["MySQL", "MongoDB", "SQLite", "JPA/JPQL"]
                },
                tools: {
                    title: "Tools & Methodologies",
                    items: ["Git", "REST API", "MVC", "SOLID", "Agile", "Salesforce"]
                }
            }
        },
        experience: {
            title: "Experience",
            items: [
                {
                    date: "2023 - 2025",
                    title: "Student - Programmer Analyst",
                    company: "Collège Bois-de-Boulogne, Montréal",
                    description: "Intensive training in software development, database management, and modern programming methodologies."
                },
                {
                    date: "2014 - 2023",
                    title: "Long Distance Driver",
                    company: "Prince Logistique, Lachine",
                    description: "Managed logistics and long-distance deliveries, developing strong organizational and time management skills."
                },
                {
                    date: "1999 - 2010",
                    title: "Owner & Administrator - Cybercafé",
                    company: "SRL \"Seleron\", Chisinau",
                    description: "Managed IT infrastructure, developed automation scripts, administered databases, and optimized network security."
                }
            ]
        },
        services: {
            title: "Services Offered",
            items: [
                {
                    icon: "💻",
                    title: "Web Development",
                    description: "Full-stack web applications using modern frameworks and best practices. From simple websites to complex web applications."
                },
                {
                    icon: "🔌",
                    title: "API Development",
                    description: "RESTful API design and implementation with proper documentation, security, and scalability considerations."
                },
                {
                    icon: "📊",
                    title: "Data Analysis",
                    description: "Data processing, analysis, and visualization to help make informed business decisions."
                },
                {
                    icon: "🗄️",
                    title: "Database Design",
                    description: "Efficient database architecture design and optimization for both SQL and NoSQL systems."
                },
                {
                    icon: "☁️",
                    title: "Salesforce Development",
                    description: "Custom Salesforce solutions using Lightning components and APEX programming."
                },
                {
                    icon: "🔧",
                    title: "Technical Consulting",
                    description: "Technology assessment and recommendations for optimal solutions based on your business needs."
                }
            ]
        },
        contact: {
            title: "Get In Touch",
            subtitle: "Let's Connect",
            description: "I'm currently available for freelance projects and full-time opportunities. Feel free to reach out!",
            email: "seleron@gmail.com",
            phone: "438-405-9577",
            github: "GitHub",
            alerts: {
                cvUnavailable: "CV file will be available soon!"
            }
        },
        footer: {
            copyright: "© 2025 Dmitrii Mihailov.",
            rights: "All rights reserved."
        }
    },
    fr: {
        nav: {
            home: "Accueil",
            about: "À propos",
            skills: "Compétences",
            experience: "Expérience",
            services: "Services",
            contact: "Contact"
        },
        hero: {
            greeting: "Bonjour, je suis",
            name: "Dmitrii Mihailov",
            role: "Analyste Programmeur",
            description: "Développeur passionné avec expertise en développement full-stack, analyse de données et architecture logicielle moderne. Transformer les idées en solutions élégantes.",
            contactBtn: "Me Contacter",
            downloadBtn: "Télécharger CV"
        },
        codeWindow: {
            line1: `<span class="keyword">class</span> <span class="class">Développeur</span> {`,
            line2: `  <span class="keyword">constructor</span>() {`,
            line3: `    <span class="keyword">this</span>.nom = <span class="string">"Dmitrii Mihailov"</span>;`,
            line4: `    <span class="keyword">this</span>.compétences = [<span class="string">"Java"</span>, <span class="string">"Python"</span>, <span class="string">"C#"</span>];`,
            line5: `    <span class="keyword">this</span>.passion = <span class="string">"Résolution de problèmes"</span>;`,
            line6: `  }`,
            line7: ``,
            line8: `  <span class="function">créerSolutions</span>() {`,
            line9: `    <span class="keyword">return</span> <span class="string">"Élégant & Efficace"</span>;`,
            line10: `  }`,
            line11: `}`
        },
        about: {
            title: "À Propos",
            paragraph1: "Développeur analyste débutant passionné par le développement d'API et l'analyse de données. Avec une formation en programmation orientée objet (Java, Python, C#) et une solide expérience dans la gestion de projets technologiques, je cherche à contribuer à des initiatives innovantes axées sur l'automatisation et la prise de décision fondée sur les données.",
            paragraph2: "Mon parcours diversifié, allant de la médecine à la logistique, m'a doté de compétences uniques en communication, leadership et résolution de problèmes. Cette expérience multidisciplinaire me permet d'aborder les défis techniques sous différents angles et de trouver des solutions créatives."
        },
        skills: {
            title: "Compétences Techniques",
            categories: {
                languages: {
                    title: "Langages de Programmation",
                    items: ["Java", "Python", "C#", "JavaScript", "APEX"]
                },
                frameworks: {
                    title: "Frameworks & Bibliothèques",
                    items: ["Jakarta EE", "ASP.Net Core MVC", "Flask/FastAPI", "Node.js/Express", "Bootstrap"]
                },
                databases: {
                    title: "Bases de Données",
                    items: ["MySQL", "MongoDB", "SQLite", "JPA/JPQL"]
                },
                tools: {
                    title: "Outils & Méthodologies",
                    items: ["Git", "API REST", "MVC", "SOLID", "Agile", "Salesforce"]
                }
            }
        },
        experience: {
            title: "Expérience",
            items: [
                {
                    date: "2023 - 2025",
                    title: "Étudiant - Analyste Programmeur",
                    company: "Collège Bois-de-Boulogne, Montréal",
                    description: "Formation intensive en développement logiciel, gestion de bases de données et méthodologies de programmation modernes."
                },
                {
                    date: "2014 - 2023",
                    title: "Chauffeur Longue Distance",
                    company: "Prince Logistique, Lachine",
                    description: "Gestion de la logistique et des livraisons longue distance, développement de solides compétences organisationnelles et de gestion du temps."
                },
                {
                    date: "1999 - 2010",
                    title: "Propriétaire et Administrateur - Cybercafé",
                    company: "SRL \"Seleron\", Chisinau",
                    description: "Gestion de l'infrastructure informatique, développement de scripts d'automatisation, administration de bases de données et optimisation de la sécurité réseau."
                }
            ]
        },
        services: {
            title: "Services Offerts",
            items: [
                {
                    icon: "💻",
                    title: "Développement Web",
                    description: "Applications web full-stack utilisant des frameworks modernes et les meilleures pratiques. Des sites simples aux applications web complexes."
                },
                {
                    icon: "🔌",
                    title: "Développement d'API",
                    description: "Conception et implémentation d'API RESTful avec documentation appropriée, sécurité et considérations d'évolutivité."
                },
                {
                    icon: "📊",
                    title: "Analyse de Données",
                    description: "Traitement, analyse et visualisation de données pour aider à prendre des décisions d'affaires éclairées."
                },
                {
                    icon: "🗄️",
                    title: "Conception de Base de Données",
                    description: "Conception et optimisation efficace d'architecture de base de données pour les systèmes SQL et NoSQL."
                },
                {
                    icon: "☁️",
                    title: "Développement Salesforce",
                    description: "Solutions Salesforce personnalisées utilisant les composants Lightning et la programmation APEX."
                },
                {
                    icon: "🔧",
                    title: "Consultation Technique",
                    description: "Évaluation technologique et recommandations pour des solutions optimales basées sur vos besoins d'affaires."
                }
            ]
        },
        contact: {
            title: "Me Contacter",
            subtitle: "Restons en Contact",
            description: "Je suis actuellement disponible pour des projets freelance et des opportunités à temps plein. N'hésitez pas à me contacter!",
            email: "seleron@gmail.com",
            phone: "438-405-9577",
            github: "GitHub",
            alerts: {
                cvUnavailable: "Le fichier CV sera bientôt disponible!"
            }
        },
        footer: {
            copyright: "© 2025 Dmitrii Mihailov.",
            rights: "Tous droits réservés."
        }
    }
};