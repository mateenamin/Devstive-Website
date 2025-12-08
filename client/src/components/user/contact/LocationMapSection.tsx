const MapSection: React.FC = () => {
  return (
    <section className="w-full h-[400px]">
      <iframe
        className="w-full h-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3408.5202146351867!2d74.20090377511126!3d31.317003357162413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391855001a2e3825%3A0xfe51b9cbae6aea10!2sBahria%20Orchard%20Raiwind%20Road%20Lahore!5e0!3m2!1sen!2s!4v1764412119109!5m2!1sen!2s"
      ></iframe>
      
    </section>
  );
};

export default MapSection;
