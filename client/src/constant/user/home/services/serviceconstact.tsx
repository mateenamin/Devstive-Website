import type { Service } from "@/types/home/services/serviceTypes";
import webdev from "@/assets/home/service/webdev.jpg";
import marketing from "@/assets/home/service/marketing.jpg";
import appdev from "@/assets/home/service/appdev.jpg";
import aidev from "@/assets/home/service/aidev.jpg";
import saasdev from "@/assets/home/service/saasdev.jpg";
import contentwriting from "@/assets/home/service/contentwriting.jpg";
import design from "@/assets/home/service/design.jpg";

export const SERVICES: Service[] = [
  {
    name: "Web Development",
    image: webdev,
    description: "We craft high-performance, visually engaging websites using modern tech stacks like React, Next.js, and Tailwind CSS. Whether it's a landing page, corporate portal, or complex dashboard, our web solutions are tailored to enhance your digital presence and business performance.",
    link: "/services/web-development",
    features: [
      "Responsive Design",
      "SEO Optimization",
      "Next.js / React / Tailwind",
      "CMS Integration (WordPress, Headless)"
    ],
    benefits: [
      "Faster load times",
      "Better user engagement",
      "Mobile-friendly layouts",
      "Improved search visibility"
    ],
  },
  {
    name: "App Development",
    image: appdev,
    description: "Our mobile apps deliver seamless performance and beautiful user interfaces across Android and iOS. From idea validation to App Store launch, we use Flutter, React Native, and native stacks to build cross-platform apps that scale with your users' needs.",
    link: "/services/app-development",
    features: [
      "Flutter & React Native",
      "Native iOS/Android builds",
      "Firebase & Supabase integration",
      "Push notifications"
    ],
    benefits: [
      "Wider audience reach",
      "Reduced development cost",
      "Faster go-to-market",
      "Scalable backend integration"
    ],
  },
  {
    name: "Digital Marketing",
    image: marketing,
    description: "We help brands grow through result-oriented digital marketing strategies. From SEO and paid ads to email campaigns and content marketing, we use data-driven insights to drive traffic, generate leads, and increase ROI across all digital touchpoints.",
    link: "/services/digital-marketing",
    features: [
      "SEO & SEM",
      "Google & Facebook Ads",
      "Email & SMS Campaigns",
      "Analytics & Insights"
    ],
    benefits: [
      "Higher traffic and leads",
      "Targeted marketing spend",
      "Better ROI on campaigns",
      "Brand growth"
    ],
  },
  {
    name: "AI Solutions",
    image: aidev,
    description: "Leverage the power of Artificial Intelligence to automate tasks, predict trends, and personalize user experiences. We build AI-driven systems including chatbots, recommendation engines, predictive analytics tools, and NLP-based applications tailored to your business.",
    link: "/services/ai-solutions",
    features: [
      "Chatbots & Virtual Assistants",
      "Predictive Analytics",
      "Computer Vision",
      "NLP & Sentiment Analysis"
    ],
    benefits: [
      "Process automation",
      "Cost reduction",
      "Intelligent decision-making",
      "24/7 customer support"
    ],
  },
  {
    name: "Custom / SaaS Development",
    image: saasdev,
    description: "We design and develop scalable SaaS platforms and custom software that solve real business problems. With cloud-native architecture, multi-tenancy, role-based access, and secure APIs, we ensure your product is ready for growth and high availability.",
    link: "/services/saas-development",
    features: [
      "Multi-tenant architecture",
      "Subscription billing",
      "Role-based access control",
      "CI/CD and DevOps pipelines"
    ],
    benefits: [
      "Recurring revenue model",
      "Cloud-native infrastructure",
      "High scalability",
      "Quick iteration cycles"
    ],
  },
  {
    name: "Content Writing",
    image: contentwriting,
    description: "Great content tells your story, builds trust, and drives conversions. Our team crafts SEO-optimized blogs, product descriptions, landing page copy, and brand messaging that connects with your audience and supports your digital marketing goals.",
    link: "/services/content-writing",
    features: [
      "Blog writing",
      "Product descriptions",
      "Landing page copy",
      "Proofreading & Editing"
    ],
    benefits: [
      "Improved brand credibility",
      "Increased traffic via SEO",
      "Stronger conversions",
      "Content tailored to your niche"
    ],
  },
  {
    name: "UI/UX Design",
    image: design,
    description: "We create user-first, aesthetically pleasing designs backed by usability research and behavioral insights. From wireframes to full design systems, our UI/UX solutions ensure your apps and websites are easy to use, visually impressive, and aligned with your brand identity.",
    link: "/services/ui-ux-design",
    features: [
      "Wireframes & Prototypes",
      "Design Systems",
      "User Research",
      "Figma & Adobe XD"
    ],
    benefits: [
      "Increased user satisfaction",
      "Lower bounce rates",
      "Enhanced usability",
      "Stronger brand identity"
    ],
  },
];
