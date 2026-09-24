const projectContent = {
  shop: {
    title: 'ShopEase Commerce',
    category: 'E-commerce Experience',
    image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=900&q=80',
    description: 'A modern storefront designed to improve online shopping flow, product discovery, and conversion through a clean user experience and mobile-first responsive design.',
    points: [
      'Designed a responsive storefront for mobile and desktop users.',
      'Structured product categories and a smooth shopping journey.',
      'Improved customer flow with focused UI and clean call-to-action design.'
    ]
  },
  taskflow: {
    title: 'TaskFlow Pro',
    category: 'Productivity Dashboard',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    description: 'A productivity app concept focused on team collaboration, task planning, and status tracking with an organized dashboard and improved workflow visibility.',
    points: [
      'Built a dashboard layout for project tracking and task ownership.',
      'Simplified workflow visibility for teams and managers.',
      'Focused on clarity, accessibility, and efficient team communication.'
    ]
  },
  insight: {
    title: 'InsightBoard',
    category: 'Analytics Dashboard',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    description: 'A performance dashboard concept for monitoring business metrics, trends, and data-driven decisions through interactive visual reporting.',
    points: [
      'Created clean KPI-focused layouts for decision support.',
      'Designed analytics cards and chart-driven summaries.',
      'Emphasized clarity in business reporting and metric tracking.'
    ]
  },
  sql: {
    title: 'SQL Skills',
    category: 'Data Query & Analysis',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    description: 'SQL is my core data skill. I use it to query databases, combine tables, clean data, and build reliable reporting logic for business analysis.',
    points: [
      'Writing efficient SQL queries for analysis and reporting.',
      'Using joins, filters, grouping, and aggregations to extract insights.',
      'Working with structured data to support dashboards and business decisions.'
    ]
  },
  powerbi: {
    title: 'Power BI Skills',
    category: 'Business Intelligence',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    description: 'Power BI helps turn raw business data into clear dashboards, interactive insights, and decision-ready reporting experiences.',
    points: [
      'Creating dashboards with KPIs and trend reporting.',
      'Transforming business data into visual insights.',
      'Building reporting views for stakeholders and operations teams.'
    ]
  },
  python: {
    title: 'Python Skills',
    category: 'Automation & Analysis',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80',
    description: 'Python is used for automating repetitive work, cleaning datasets, and exploring information quickly with scriptable analysis.',
    points: [
      'Performing data cleaning and transformation tasks.',
      'Building scripts for automation and quick analysis workflows.',
      'Supporting reporting and data processing with efficient logic.'
    ]
  },
  excel: {
    title: 'Excel Skills',
    category: 'Spreadsheet Analysis',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    description: 'Excel is a practical tool for tracking metrics, analyzing trends, and turning raw data into structured business insights.',
    points: [
      'Using formulas, pivot tables, and data summaries.',
      'Cleaning and organizing data for reporting.',
      'Preparing decision-ready spreadsheets for operational analysis.'
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const key = params.get('skill') || params.get('project') || 'shop';
const content = projectContent[key] || projectContent.shop;

document.getElementById('detailTitle').textContent = content.title;
document.getElementById('detailCategory').textContent = content.category;
document.getElementById('detailDescription').textContent = content.description;
document.getElementById('detailImage').src = content.image;
document.getElementById('detailImage').alt = content.title;

const list = document.getElementById('detailPoints');
content.points.forEach(point => {
  const li = document.createElement('li');
  li.textContent = point;
  list.appendChild(li);
});

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
}
