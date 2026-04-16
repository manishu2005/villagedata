import { useState } from "react";
import { validate } from "./Validation";
import { registerUser } from "../../api/auth";
import toast from "react-hot-toast";

export default function RegisterForm() {
  const [form, setForm] = useState({
    email: "", businessName: "", gstNumber: "", phone: "", password: "", confirmPassword: "",
  });
  const [errors, setErrors] = useState<any>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(form);
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }

    try {
      await registerUser(form);
      setIsSubmitted(true);
      toast.success("Registration request sent!");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center p-8 bg-white shadow-xl rounded-2xl max-w-md border border-blue-50">
        <div className="text-5xl mb-4 text-blue-500">📩</div>
        <h2 className="text-2xl font-bold text-gray-800">Application Received</h2>
        <p className="text-gray-500 mt-2">
          Your account is currently <strong>PENDING_APPROVAL</strong>. 
          We have sent a confirmation email to <span className="text-blue-600">{form.email}</span>.
        </p>
        <p className="text-sm text-gray-400 mt-4">
          Our admin team will review your business details. You will be notified via email once approved.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 shadow-xl rounded-2xl w-full max-w-md border space-y-4">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Create Business Account</h2>
      
      <div>
        <input className={`w-full p-3 border rounded-lg focus:ring-2 outline-none ${errors.email ? 'border-red-500' : 'focus:ring-blue-500'}`}
          placeholder="Business Email" type="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        placeholder="Registered Business Name"
        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
      />

      <div className="grid grid-cols-2 gap-2">
        <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="GST Number (Optional)"
          onChange={(e) => setForm({ ...form, gstNumber: e.target.value })}
        />
        <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Phone (+91...)"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>

      <div className="space-y-3">
        <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          type="password" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          type="password" placeholder="Confirm Password"
          onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
        />
        {(errors.password || errors.confirmPassword) && (
          <p className="text-red-500 text-xs">{errors.password || errors.confirmPassword}</p>
        )}
      </div>

      <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition-colors mt-4">
        Submit Registration
      </button>
    </form>
  );
}