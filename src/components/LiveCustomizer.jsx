import React, { useState } from 'react';
import { Settings, X, Save, RotateCcw, Upload, Download } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function LiveCustomizer({ config, onUpdateConfig, onReset }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(config);

  const toggleDrawer = () => {
    playSound('click');
    setIsOpen(!isOpen);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLetterChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      luxuryLetter: {
        ...prev.luxuryLetter,
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    playSound('chime');
    onUpdateConfig(formData);
    setIsOpen(false);
  };

  const handleFileUpload = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        handleChange(field, uploadEvent.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      {/* Top Right Customize Button */}
      <button
        onClick={toggleDrawer}
        onMouseEnter={() => playSound('hover')}
        className="fixed top-6 right-6 z-40 px-4 py-2 rounded-full bg-[#121214]/80 border border-[#D4AF37]/40 text-xs uppercase tracking-widest text-[#F7E7CE] flex items-center gap-2 backdrop-blur-md hover:bg-[#D4AF37] hover:text-black transition-all shadow-lg gold-glow-sm"
      >
        <Settings className="w-4 h-4" />
        <span>Customize</span>
      </button>

      {/* Slide-over Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md h-full bg-[#0d0d10] border-l border-[#D4AF37]/30 p-6 overflow-y-auto flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <h3 className="font-serif text-2xl text-white font-medium">
                  Live Customizer
                </h3>
                <button
                  onClick={toggleDrawer}
                  className="p-2 rounded-full bg-white/10 text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="font-sans text-xs text-[#CFCFCF]/70 mb-6">
                Update sister's name, subtitle, and letter message instantly.
              </p>

              {/* Sister Name */}
              <div className="mb-5">
                <label className="block text-xs uppercase tracking-widest text-[#D4AF37] mb-2 font-medium">
                  Sister's Name
                </label>
                <input
                  type="text"
                  value={formData.sisterName}
                  onChange={(e) => handleChange('sisterName', e.target.value)}
                  className="w-full bg-[#16161c] border border-white/20 rounded-xl px-4 py-2.5 text-white font-serif text-lg focus:border-[#D4AF37] outline-none"
                />
              </div>

              {/* Hero Subtitle */}
              <div className="mb-5">
                <label className="block text-xs uppercase tracking-widest text-[#D4AF37] mb-2 font-medium">
                  Hero Subtitle
                </label>
                <textarea
                  rows="2"
                  value={formData.heroSubtitle}
                  onChange={(e) => handleChange('heroSubtitle', e.target.value)}
                  className="w-full bg-[#16161c] border border-white/20 rounded-xl px-4 py-2.5 text-white font-sans text-sm focus:border-[#D4AF37] outline-none"
                />
              </div>

              {/* Hero Portrait Image Upload */}
              <div className="mb-5">
                <label className="block text-xs uppercase tracking-widest text-[#D4AF37] mb-2 font-medium">
                  Hero Portrait Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'heroImage')}
                  className="w-full text-xs text-[#CFCFCF] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37]/20 file:text-[#F7E7CE] hover:file:bg-[#D4AF37] hover:file:text-black cursor-pointer"
                />
              </div>

              {/* Luxury Letter Body */}
              <div className="mb-5">
                <label className="block text-xs uppercase tracking-widest text-[#D4AF37] mb-2 font-medium">
                  Letter Message
                </label>
                <textarea
                  rows="6"
                  value={formData.luxuryLetter.body}
                  onChange={(e) => handleLetterChange('body', e.target.value)}
                  className="w-full bg-[#16161c] border border-white/20 rounded-xl px-4 py-2.5 text-white font-serif text-sm focus:border-[#D4AF37] outline-none"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  playSound('click');
                  onReset();
                  setIsOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl border border-red-500/40 text-red-400 text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-colors"
              >
                Reset
              </button>

              <button
                onClick={handleSave}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F7E7CE] text-black font-semibold text-xs uppercase tracking-widest shadow-lg flex items-center gap-2 hover:opacity-95 transition-opacity"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
