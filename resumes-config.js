(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PORTFOLIO_RESUMES = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  return [
    {
      id: 'software-engineer',
      title: 'Software Engineer',
      role: 'Software Engineer',
      category: 'Engineering',
      description: 'Java, Python, DSA, software development, and end-to-end problem-solving.',
      featured: true,
      order: 1,
      filename: 'ArpithaMedarametla SOFTWARE ENGINEER.pdf',
      path: 'resume/ArpithaMedarametla SOFTWARE ENGINEER.pdf'
    },
    {
      id: 'frontend-developer',
      title: 'Frontend Developer',
      role: 'Frontend Developer',
      category: 'Frontend',
      description: 'React, JavaScript, HTML, CSS, responsive UI systems, and modern frontend engineering.',
      featured: false,
      order: 2,
      filename: 'ARPITHA_MEDARAMETLA_FRONTEND_DEVELOPER__RESUME (1).pdf',
      path: 'resume/ARPITHA_MEDARAMETLA_FRONTEND_DEVELOPER__RESUME (1).pdf'
    },
    {
      id: 'backend-developer',
      title: 'Backend Developer',
      role: 'Backend Developer',
      category: 'Backend',
      description: 'Node.js, Express, REST APIs, databases, authentication, and scalable backend services.',
      featured: false,
      order: 3,
      filename: 'ARPITHA_MEDARAMETLA_BACKEND_DEVELOPER__RESUME.pdf',
      path: 'resume/ARPITHA_MEDARAMETLA_BACKEND_DEVELOPER__RESUME.pdf'
    },
    {
      id: 'dotnet-fullstack',
      title: '.NET Full Stack Developer',
      role: '.NET Full Stack Developer',
      category: 'Full Stack',
      description: '.NET development, C#, APIs, relational data modeling, and full-stack web engineering.',
      featured: false,
      order: 4,
      filename: 'ARPITHA_MEDARAMETLA__NET_FULL_STACK_DEVELOPER_RESUME.pdf',
      path: 'resume/ARPITHA_MEDARAMETLA__NET_FULL_STACK_DEVELOPER_RESUME.pdf'
    },
    {
      id: 'product-management',
      title: 'Product Management Associate',
      role: 'Product Management Associate',
      category: 'Product',
      description: 'Product development, technical coordination, user research, and software delivery.',
      featured: false,
      order: 5,
      filename: 'ARPITHA_MEDARAMETLA__PRODUCT_MANAGEMENT_ASSOCIATE_RESUME.pdf',
      path: 'resume/ARPITHA_MEDARAMETLA__PRODUCT_MANAGEMENT_ASSOCIATE_RESUME.pdf'
    }
  ];
}));
