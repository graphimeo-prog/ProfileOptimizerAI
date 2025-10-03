import type { PromptSection } from './types';
import { UserIcon, BriefcaseIcon, PencilIcon, UsersIcon, CameraIcon, ImageIcon } from './components/icons';

export const PROMPT_SECTIONS: PromptSection[] = [
  {
    id: 'profile',
    title: 'Optimiser son profil LinkedIn',
    description: 'Ton profil LinkedIn est ta vitrine digitale. Chaque mot influence la perception des recruuteurs, prospects ou partenaires. L’IA permet d’analyser ton profil comme le ferait un recruteur et de générer une version plus claire, plus vendeuse, plus impactante.',
    icon: UserIcon,
    prompts: [
      {
        id: 'p1.1',
        title: 'Optimiser le titre professionnel',
        description: 'Le titre est la première chose que l’on voit. Il doit contenir des mots-clés recherchés et une promesse de valeur.',
        promptTemplate: `Je suis {userInput}. Analyse mon profil et propose-moi 10 titres LinkedIn impactants qui :
- contiennent des mots-clés recherchés par les recruteurs
- montrent clairement ma proposition de valeur
- sont percutants et lisibles en moins de 120 caractères.`,
        advancedPromptTemplate: `En tant qu'expert en personal branding sur LinkedIn, génère 5 titres LinkedIn optimisés pour le SEO interne de LinkedIn, puis 5 titres orientés storytelling personnel pour le profil suivant : {userInput}. Explique pour chacun à quel public il s’adresse (recruteur, client, partenaire).`,
        userInputLabel: 'Votre fonction actuelle et secteur',
        placeholder: 'ex: Chef de projet digital dans le e-commerce',
      },
      {
        id: 'p1.2',
        title: 'Rédiger la section À propos',
        description: 'Le résumé est un pitch commercial de toi-même. Il doit suivre une structure persuasive : accroche → expertise → preuve → appel à l’action.',
        promptTemplate: `Voici mon parcours : {userInput}. Réécris mon résumé LinkedIn en 3 parties :
1. Une accroche captivante (question, citation ou phrase choc)
2. Mon expertise et mes résultats concrets (utilise des chiffres si possible)
3. Une conclusion avec un appel à l’action clair (me contacter, échanger, collaborer).`,
        advancedPromptTemplate: `Transforme mon résumé LinkedIn en 2 versions distinctes basées sur mon parcours : {userInput}.
1. Une version storytelling inspirante qui raconte mon parcours et mes motivations.
2. Une version orientée business, directe et axée sur les résultats et la valeur que j'apporte.
Donne-moi aussi un plan type pour varier mon résumé selon mes objectifs.`,
        userInputLabel: 'Votre parcours / CV / résumé actuel',
        placeholder: 'Copiez-collez votre résumé actuel ou décrivez votre parcours ici.',
      },
      {
        id: 'p1.3',
        title: 'Optimiser les expériences professionnelles',
        description: 'Les descriptions doivent être orientées résultats (KPIs) et non seulement descriptives. Utilise la méthode STAR (Situation, Tâche, Action, Résultats).',
        promptTemplate: `Voici la description de mon poste actuel : {userInput}. Réécris-la en utilisant la méthode STAR (Situation, Tâche, Action, Résultats) et en mettant en avant mes résultats chiffrés. Ajoute 5 bullet points clairs et impactants.`,
        advancedPromptTemplate: `Réécris mon expérience professionnelle (décrite ici : {userInput}) en deux styles différents :
1. Un style orienté recruteurs (avec mots-clés ATS et compétences techniques).
2. Un style orienté clients (mettant en avant les bénéfices apportés, avec du storytelling).
Compare les deux versions pour m'aider à choisir.`,
        userInputLabel: 'Description de votre poste',
        placeholder: 'Copiez-collez la description d\'une de vos expériences professionnelles.',
      },
      {
        id: 'p1.4',
        title: 'Profil multilingue',
        description: 'Traduction + adaptation culturelle. Exemple : un “business developer” français ≠ un “sales executive” US.',
        promptTemplate: `Traduis et adapte mon profil LinkedIn (titre et résumé : {userInput}) pour le marché [anglais / espagnol / allemand... à préciser par l'utilisateur]. Mets les bons intitulés de poste et un ton adapté à la culture locale.`,
        advancedPromptTemplate: `Crée deux versions de mon profil LinkedIn en anglais (basé sur ces informations : {userInput}) :
1. Une pour le marché US (direct, orienté résultats).
2. Une pour le marché UK (plus nuancé et corporate).
Explique les différences culturelles et linguistiques clés entre les deux versions.`,
        userInputLabel: 'Votre titre et résumé à traduire/adapter + le marché cible',
        placeholder: 'ex: "Directeur Marketing dans le luxe. Résumé : ... " pour le marché allemand.',
      }
    ],
  },
  {
    id: 'analysis',
    title: 'Analyser des offres d’emploi et entreprises',
    description: 'Analyser une offre ou une entreprise avec l’IA, c’est gagner du temps et cibler parfaitement sa candidature.',
    icon: BriefcaseIcon,
    prompts: [
        {
            id: 'p2.1',
            title: 'Analyse d’une offre d’emploi',
            description: 'Extrayez les informations essentielles d\'une offre d\'emploi pour mieux cibler votre candidature.',
            promptTemplate: `Voici une offre d’emploi : {userInput}. Analyse-la et donne-moi :
- Les 5 compétences clés (hard et soft skills)
- Les mots-clés ATS à utiliser dans mon CV/profil
- Les responsabilités principales
- Un résumé en 3 phrases claires.`,
            advancedPromptTemplate: `Analyse cette offre d’emploi : {userInput} et crée une checklist détaillée :
- 10 compétences indispensables.
- 10 mots-clés ATS exacts.
- Le profil type recherché (expérience, formation, personnalité).
Donne-moi aussi 3 conseils stratégiques pour adapter mon profil afin de maximiser mes chances de passer les filtres ATS et d'attirer l'attention du recruteur.`,
            userInputLabel: 'Offre d\'emploi',
            placeholder: 'Copiez-collez l\'intégralité de l\'offre d\'emploi ici.',
        },
        {
            id: 'p2.2',
            title: 'Adapter son profil/CV à l’offre',
            description: 'Modifiez votre profil pour qu\'il corresponde parfaitement à une offre spécifique.',
            promptTemplate: `Voici une offre d’emploi : [coller l'offre]. Et voici mon profil LinkedIn : {userInput}. Adapte mon profil pour qu’il corresponde mieux à l'offre. Reformule mes expériences pour faire ressortir les compétences demandées.`,
            advancedPromptTemplate: `Crée deux versions de mon profil adapté à cette offre d'emploi : [coller l'offre]. Mon profil actuel est : {userInput}.
1. Une version optimisée pour les mots-clés ATS (maximisation algorithmique)
2. Une version optimisée pour le storytelling (persuasion humaine, destinée au recruteur)
Explique les avantages de chaque version.`,
            userInputLabel: 'Votre profil/CV + l\'offre d\'emploi',
            placeholder: 'Collez d\'abord votre profil/CV, puis l\'offre d\'emploi.',
        },
        {
            id: 'p2.3',
            title: 'Analyse d’entreprise',
            description: 'Obtenez un résumé des informations clés sur une entreprise avant un entretien.',
            promptTemplate: `Voici le contenu de la page "À propos" d'une entreprise LinkedIn : {userInput}. Résume :
- Les valeurs clés
- Les projets/actualités principales
- Le ton de communication
- Les opportunités pour un candidat comme moi.`,
            advancedPromptTemplate: `Analyse cette description d'entreprise : {userInput} et génère :
- 3 questions intelligentes et pertinentes à poser en entretien.
- 3 arguments personnalisés pour montrer que je suis aligné avec leurs valeurs.
- Un pitch de 2 phrases percutantes que je peux utiliser pour montrer mon intérêt.`,
            userInputLabel: 'Page "À propos" ou description de l\'entreprise',
            placeholder: 'Copiez-collez le contenu de la page entreprise LinkedIn ici.',
        },
    ]
  },
  {
    id: 'content',
    title: 'Créer et planifier du contenu LinkedIn',
    description: 'Publier sur LinkedIn, c’est construire son autorité et sa visibilité. L’IA est ton rédacteur fantôme.',
    icon: PencilIcon,
    prompts: [
        {
            id: 'p3.1',
            title: 'Générer des idées de posts',
            description: 'Trouvez l\'inspiration pour vos prochaines publications afin de montrer votre expertise.',
            promptTemplate: `Je suis {userInput}. Génère 20 idées de posts LinkedIn qui :
- montrent mon expertise
- apportent de la valeur éducative
- favorisent l’engagement (likes, commentaires, partages).`,
            advancedPromptTemplate: `Je suis {userInput}. Propose-moi 10 idées de posts LinkedIn inspirés des formats qui génèrent le plus d’engagement dans mon secteur. Classe-les par catégorie : storytelling personnel / contenu éducatif / post inspirant / sujet tendance. Pour chaque idée, propose une accroche percutante.`,
            userInputLabel: 'Votre fonction/secteur',
            placeholder: 'ex: Expert en cybersécurité, Coach agile, etc.',
        },
        {
            id: 'p3.2',
            title: 'Rédiger un post engageant',
            description: 'Utilisez des méthodes de copywriting éprouvées comme AIDA pour maximiser l\'impact de vos posts.',
            promptTemplate: `Écris un post LinkedIn de 200 mots sur {userInput}. Utilise la méthode AIDA :
- Accroche qui capte l’attention
- Développement qui suscite l’Intérêt (histoire, faits)
- Désir en mettant en avant le bénéfice concret
- Action avec un appel à commenter ou partager.`,
            advancedPromptTemplate: `Crée 3 versions du même post LinkedIn sur le sujet suivant : {userInput}.
1. Une version storytelling inspirante.
2. Une version factuelle avec des chiffres et des données pour renforcer la crédibilité.
3. Une version humoristique mais professionnelle, pour créer de la connivence.`,
            userInputLabel: 'Sujet de votre post',
            placeholder: 'ex: L\'importance du management bienveillant, Les dernières tendances IA, etc.',
        },
        {
            id: 'p3.3',
            title: 'Calendrier éditorial',
            description: 'Planifiez votre contenu sur un mois pour une présence régulière et stratégique.',
            promptTemplate: `Je suis {userInput}. Crée un calendrier éditorial LinkedIn de 1 mois (3 posts/semaine). Donne pour chaque post : titre, idée de contenu, objectif (visibilité, expertise, engagement).`,
            advancedPromptTemplate: `Je suis {userInput}. Crée un calendrier éditorial sur 1 mois basé sur les grands événements/actualités de mon secteur. Pour chaque post, propose un titre, un type de contenu (ex: carrousel, sondage, texte long), un objectif principal et 3 hashtags pertinents.`,
            userInputLabel: 'Votre profil/secteur',
            placeholder: 'ex: Spécialiste marketing B2B, Développeur Web3, etc.',
        },
    ]
  },
  {
    id: 'network',
    title: 'Développer son réseau et interagir',
    description: 'Un réseau ne sert à rien s’il n’est pas activé. L’IA t’aide à rédiger des messages personnalisés qui ouvrent des portes.',
    icon: UsersIcon,
    prompts: [
        {
            id: 'p4.1',
            title: 'Messages de mise en relation',
            description: 'Rédigez des invitations personnalisées qui augmentent vos chances d\'être accepté.',
            promptTemplate: `Écris un message de mise en relation LinkedIn court et professionnel pour me connecter avec {userInput}. Mentionne une raison claire de la connexion et reste authentique.`,
            advancedPromptTemplate: `Propose 3 versions de message de mise en relation pour {userInput} :
1. Une version orientée curiosité (demander à en savoir plus sur son parcours).
2. Une version orientée valeur (partager une ressource utile ou un conseil).
3. Une version orientée opportunité (proposer une collaboration potentielle).`,
            userInputLabel: 'Profil de la personne à contacter',
            placeholder: 'ex: un recruteur chez Google, un expert en IA, un potentiel client.',
        },
        {
            id: 'p4.2',
            title: 'Messages post-candidature',
            description: 'Faites un suivi professionnel après avoir postulé pour un emploi.',
            promptTemplate: `J’ai postulé chez {userInput}. Rédige un message LinkedIn pour remercier le recruteur, rappeler ma motivation et mon intérêt pour le poste.`,
            advancedPromptTemplate: `J’ai postulé chez {userInput}. Crée deux versions de message de suivi pour le recruteur :
1. Une version courte et impactante (3 lignes maximum).
2. Une version plus détaillée et professionnelle (5-6 lignes), mentionnant un aspect spécifique de l'entreprise qui m'intéresse.`,
            userInputLabel: 'Nom de l\'entreprise et du poste',
            placeholder: 'ex: chez "TechCorp" pour le poste de "Data Scientist".',
        },
        {
            id: 'p4.3',
            title: 'Commentaires sur des posts',
            description: 'Interagissez de manière pertinente pour augmenter votre visibilité et montrer votre expertise.',
            promptTemplate: `Voici un post LinkedIn : {userInput}. Écris un commentaire intelligent et engageant qui montre mon expertise et ouvre la discussion.`,
            advancedPromptTemplate: `Voici un post LinkedIn : {userInput}. Écris 3 commentaires différents pour ce post :
1. Un commentaire expert qui apporte un insight nouveau.
2. Un commentaire qui pose une question pertinente pour engager l’auteur.
3. Un commentaire de soutien qui valorise le contenu et l'auteur.`,
            userInputLabel: 'Post LinkedIn à commenter',
            placeholder: 'Copiez-collez le texte du post LinkedIn ici.',
        },
    ]
  },
  {
    id: 'photo',
    title: 'Analyser sa photo de profil',
    description: "Obtenez une analyse par IA de votre photo de profil pour vous assurer qu'elle est professionnelle et percutante.",
    icon: CameraIcon,
    prompts: [], // This section uses a custom component, not standard prompts.
  },
  {
    id: 'banner',
    title: 'Analyser sa Bannière de profil',
    description: "Optimisez votre bannière pour une première impression mémorable en obtenant une analyse détaillée par l'IA.",
    icon: ImageIcon,
    prompts: [], // This section uses a custom component.
  }
];