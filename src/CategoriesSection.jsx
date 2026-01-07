import React from 'react';
import './CategoriesSection.css';

const categories = [
  'Website Design', 'Mobile Apps', 'Android Apps', 'iPhone Apps', 'Software Architecture', 'Graphic Design', 'Logo Design', 'Public Relations', 'Logistics', 'Proofreading', 'Translation', 'Research',
  'Research Writing', 'Article Writing', 'Web Scraping', 'HTML', 'CSS', 'HTML 5', 'Javascript', 'Data Processing', 'Python', 'Wordpress', 'Web Search', 'Finance',
  'Legal', 'Linux', 'Manufacturing', 'Data Entry', 'Content Writing', 'Marketing', 'Excel', 'Ghostwriting', 'Copywriting', 'Accounting', 'MySQL', 'C++ Programming',
  'Banner Design', 'Illustration', 'Link Building', 'C# Programming', 'PHP', '3D Modelling', 'Photoshop', 'Technical Writing', 'Blogging', 'Internet Marketing', 'eCommerce'
];

const CategoriesSection = () => {
  return (
    <section className="categories-section">
      <div className="categories-section__overlay">
        <h2>
          Get work done in <br />
          <span className="categories-section__highlight">over 2700</span> different categories
        </h2>
        <div className="categories-section__grid">
          {categories.map((cat, i) => (
            <div className="categories-section__item" key={i}>{cat}</div>
          ))}
          <div className="categories-section__item categories-section__more">View more &rarr;</div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
