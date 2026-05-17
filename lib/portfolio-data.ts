// Portfolio data type definitions and utilities
export interface RawPortfolioData {
  personal: {
    name: string;
    email: string;
    phone?: string;
    title: string;
    summary: string;
  };
  skills: Record<string, string[]>;
  experience: Array<{
    title: string;
    company: string;
    period: string;
    responsibilities: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
  }>;
  projects: {
    fullStack: Array<{
      name: string;
      url?: string;
      tags: string[];
      category?: string;
      description: string;
    }>;
    mobile: Array<{
      name: string;
      playStore?: string;
      appStore?: string;
      tags: string[];
      description: string;
    }>;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  link?: string;
  github?: string;
  image?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
  skills: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    bio: string;
    email: string;
    phone?: string;
  };
  about: {
    headline: string;
    description: string;
  };
  skills: {
    category: string;
    items: string[];
  }[];
  experience: Experience[];
  projects: Project[];
  education: Array<{
    degree: string;
    school: string;
    period: string;
  }>;
}

// Transform raw data to our format
export const transformPortfolioData = (raw: RawPortfolioData): PortfolioData => {
  const projectsArray: Project[] = [];
  
  // Add full stack projects
  raw.projects.fullStack.forEach((proj, index) => {
    projectsArray.push({
      id: `fs-${index}`,
      title: proj.name,
      description: proj.description,
      tags: proj.tags,
      category: proj.category || 'Full Stack',
      link: proj.url,
    });
  });

  // Add mobile projects
  raw.projects.mobile.forEach((proj, index) => {
    projectsArray.push({
      id: `mobile-${index}`,
      title: proj.name,
      description: proj.description,
      tags: proj.tags,
      category: 'Mobile',
      link: proj.playStore || proj.appStore,
    });
  });

  return {
    personal: {
      name: raw.personal.name,
      title: raw.personal.title,
      bio: raw.personal.summary,
      email: raw.personal.email,
      phone: raw.personal.phone,
    },
    about: {
      headline: 'About Me',
      description: raw.personal.summary,
    },
    skills: Object.entries(raw.skills).map(([category, items]) => ({
      category: category.charAt(0).toUpperCase() + category.slice(1).replace(/([A-Z])/g, ' $1'),
      items,
    })),
    experience: raw.experience.map((exp, index) => ({
      id: `exp-${index}`,
      company: exp.company,
      position: exp.title,
      duration: exp.period,
      description: exp.responsibilities.join(' '),
      skills: exp.responsibilities.flatMap(r => {
        const tech = r.match(/\b(Flutter|React|Node\.js|Python|Firebase|AWS|Express|PostgreSQL|MongoDB)\b/gi) || [];
        return tech;
      }),
    })),
    projects: projectsArray,
    education: raw.education.map((edu) => ({
      degree: edu.degree,
      school: edu.institution,
      period: edu.period,
    })),
  };
};

export const getPortfolioData = async (): Promise<PortfolioData> => {
  try {
    const response = await fetch('/portfolio-data.json');
    const raw: RawPortfolioData = await response.json();
    return transformPortfolioData(raw);
  } catch (error) {
    console.error('[v0] Error loading portfolio data:', error);
    return getDefaultPortfolioData();
  }
};

export const getDefaultPortfolioData = (): PortfolioData => ({
  personal: {
    name: 'Your Name',
    title: 'Full Stack Developer',
    bio: 'Creating innovative solutions with modern technology',
    email: 'hello@example.com',
  },
  about: {
    headline: 'About Me',
    description: 'Passionate developer focused on building amazing experiences',
  },
  skills: [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
  ],
  experience: [],
  projects: [],
  education: [],
});
