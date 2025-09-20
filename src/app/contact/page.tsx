export default function ContactPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="mb-4 text-gray-700">
        We welcome inquiries, collaborations, and professional engagements.
      </p>
      <div className="space-y-2">
        <p>
          Email:{" "}
          <a href="mailto:abbasnafees682@gmail.com" className="text-indigo-700 font-medium">
            abbasnafees682@gmail.com
          </a>
        </p>
        <p>
          Phone:{" "}
          <a href="tel:+923455620621" className="text-indigo-700 font-medium">
            +92 345 5620621
          </a>
        </p>
      </div>
    </div>
  );
}
