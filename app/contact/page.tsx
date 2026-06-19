export default function ContactPage() {
  return (
    <div className="py-12 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8 text-primary-900">
        Contact Us
      </h1>
      <div className="bg-white p-8 rounded-xl shadow-md text-center space-y-4">
        <p className="text-lg">Have questions or need assistance?</p>
        <p className="text-gray-600">
          Our support team is available Monday to Friday, 9 AM - 5 PM.
        </p>
        <div className="pt-4">
          <p className="font-semibold text-primary-700">
            Email: support@scentis.com
          </p>
          <p className="font-semibold text-primary-700">
            Phone: +62 21 1234 5678
          </p>
          <p className="font-semibold text-primary-700">
            Address: Bekasi, Jawa Barat, Indonesia
          </p>
        </div>
        <p className="text-sm text-gray-500 pt-6">
          Or use the feedback form in the footer to reach us directly!
        </p>
      </div>
    </div>
  );
}
