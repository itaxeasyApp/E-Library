export default function ServicesPage() {
  
  const services = [
    {
      title: "Income Tax Services",
      description:
        "Filing of Income Tax Returns (ITR), tax planning, notices handling, and complete income tax compliance management.",
    },
    {
      title: "GST Services",
      description:
        "GST registration, monthly & annual returns, GST reconciliation, and compliance support for businesses.",
    },
    {
      title: "Accounting & Bookkeeping",
      description:
        "Complete accounting solutions including bookkeeping, ledgers, invoicing, and financial reporting.",
    },
    {
      title: "Business & Compliance",
      description:
        "Company registration, compliance management, audits, and advisory services to keep your business legally strong.",
    },
  ];

  return (
    <div className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-900">
            Our Services
          </h1>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            We provide reliable and professional finance, tax, and compliance
            services designed to help individuals and businesses grow with
            confidence.
          </p>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {services.map((service, index) => (
            <div
              key={index}
              className="border rounded-md shadow-sm p-4 hover:shadow transition"
            >
              <h2 className="text-base font-semibold text-gray-900 mb-1">
                {service.title}
              </h2>
              <p className="text-sm text-gray-600">
                {service.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}