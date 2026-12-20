"use client";

import { useState } from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <PublicHeader />
      <div className="bg-navy-900 text-white py-10">
        <div className="container-page animate-fade-up">
          <p className="text-sm text-gray-300 mb-2">Get in touch</p>
          <h1 className="text-3xl font-semibold text-white">Contact Us</h1>
          <p className="mt-2 text-gray-300 max-w-2xl">Have a question about listings, owner registration, or property management? We&apos;re here to help.</p>
        </div>
      </div>

      <div className="container-page py-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-5">
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Contact information</h2>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3"><MapPin className="h-5 w-5 text-navy-700 flex-shrink-0" /><div><p className="font-medium text-gray-900">Office</p><p className="text-gray-600">Lilongwe, Malawi</p></div></div>
              <div className="flex gap-3"><Phone className="h-5 w-5 text-navy-700 flex-shrink-0" /><div><p className="font-medium text-gray-900">Phone / WhatsApp</p><p className="text-gray-600">+265 883 640 508 (0883 640 508)</p><p className="text-gray-600"><a className="text-navy-700 hover:underline" href="https://wa.me/265883640508?text=Hello%20Kweza%20Digital%20Solutions%2C%20I%20need%20assistance%20with%20HRGMS." target="_blank" rel="noreferrer">Chat on WhatsApp</a></p></div></div>
              <div className="flex gap-3"><Mail className="h-5 w-5 text-navy-700 flex-shrink-0" /><div><p className="font-medium text-gray-900">Email</p><p className="text-gray-600">info@kwezadigitalsolutions.com</p><p className="text-gray-600">support@kwezadigitalsolutions.com</p></div></div>
              <div className="flex gap-3"><Clock className="h-5 w-5 text-navy-700 flex-shrink-0" /><div><p className="font-medium text-gray-900">Business hours</p><p className="text-gray-600">Monday – Friday: 8:00 AM – 5:00 PM</p><p className="text-gray-600">Saturday: 9:00 AM – 12:00 PM</p></div></div>
            </div>
          </div>
          <div className="card p-6 bg-navy-50 border-navy-100">
            <h3 className="font-semibold text-navy-900">For property owners</h3>
            <p className="text-sm text-gray-700 mt-2">Want to list your property on HRGMS? Register as an owner or contact our team for onboarding support.</p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="card p-6 md:p-8">
            <h2 className="text-xl font-semibold text-gray-900">Send us a message</h2>
            <p className="text-sm text-gray-600 mt-1 mb-6">Fill in the form below and we&apos;ll get back to you. (Demo form — no real message is sent.)</p>

            {submitted ? (
              <div className="rounded-lg bg-green-50 border border-green-200 p-6 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center mb-3"><Send className="h-5 w-5" /></div>
                <h3 className="font-semibold text-green-900">Message received (demo)</h3>
                <p className="text-sm text-green-800 mt-2">Thank you, {form.name || "there"}. In a live system, our team would respond to <span className="font-medium">{form.email}</span>.</p>
                <button className="btn-secondary mt-5" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Full name <span className="text-red-500">*</span></label>
                    <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="label">Email address <span className="text-red-500">*</span></label>
                    <input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Phone number</label>
                    <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+265 ..." />
                  </div>
                  <div>
                    <label className="label">Subject <span className="text-red-500">*</span></label>
                    <select className="input" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                      <option value="">Select a subject</option>
                      <option>Property enquiry</option>
                      <option>Owner registration</option>
                      <option>Tenant support</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label">Message <span className="text-red-500">*</span></label>
                  <textarea className="input min-h-[140px]" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" />
                </div>
                <div className="flex items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-gray-500">By submitting, you agree this is a demo interface.</p>
                  <button type="submit" className="btn-primary"><Send className="h-4 w-4" />Send message</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}


