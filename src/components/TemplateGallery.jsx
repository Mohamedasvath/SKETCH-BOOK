import { cartoonTemplates } from "../assets/cartoonTemplete";

function TemplateGallery({ onSelectTemplate }) {
  return (
    <div className="template-gallery">
      {cartoonTemplates.map((template) => (
        <img
          key={template.id}
          src={template.url}
          alt={template.name}
          onClick={() => onSelectTemplate(template.url)}
          className="template-img"
        />
      ))}
    </div>
  );
}

export default TemplateGallery;
