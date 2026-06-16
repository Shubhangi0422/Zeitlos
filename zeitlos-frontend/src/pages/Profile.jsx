import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import { formatDate } from '../utils/formatters';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [updating, setUpdating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email) {
      toast.warning('Please enter all required fields');
      return;
    }

    if (password && password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setUpdating(true);
    try {
      const data = { firstName, lastName, email };
      if (password) data.password = password;

      await updateProfile(data);
      toast.success('ZEITLOS profile updated successfully');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="py-16 bg-zeitlos-cream min-h-screen text-zeitlos-black">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <h1 className="font-sans font-black text-3xl md:text-5xl text-zeitlos-black tracking-luxury uppercase mb-12 border-b border-zeitlos-black/10 pb-8">
          ZEITLOS Account Profile
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Metadata Card */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white border border-zeitlos-black/5 p-6 space-y-4 shadow-sm rounded-lg">
              <h3 className="font-sans font-bold text-xs tracking-luxury uppercase text-zeitlos-gold border-b border-zeitlos-black/5 pb-2">
                Membership Details
              </h3>
              
              <div className="space-y-3 text-xs font-light">
                <div>
                  <span className="text-zeitlos-grey block uppercase text-[9px] tracking-wider mb-0.5 font-semibold">Role Tier</span>
                  <span className="text-zeitlos-black font-semibold uppercase tracking-wider">{user?.role}</span>
                </div>
                <div>
                  <span className="text-zeitlos-grey block uppercase text-[9px] tracking-wider mb-0.5 font-semibold">ZEITLOS Joined</span>
                  <span className="text-zeitlos-black">{formatDate(user?.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Form */}
          <div className="md:col-span-2">
            <div className="bg-white border border-zeitlos-black/5 p-8 shadow-sm rounded-lg">
              <h3 className="font-sans font-bold text-base text-zeitlos-black tracking-luxury uppercase mb-6 border-b border-zeitlos-black/5 pb-4">
                Update Account Information
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-luxury uppercase text-zeitlos-grey mb-1.5 font-semibold">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full bg-zeitlos-cream border border-zeitlos-black/10 text-zeitlos-black text-xs px-4 py-2.5 focus:outline-none focus:border-zeitlos-gold rounded-md transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-luxury uppercase text-zeitlos-grey mb-1.5 font-semibold">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full bg-zeitlos-cream border border-zeitlos-black/10 text-zeitlos-black text-xs px-4 py-2.5 focus:outline-none focus:border-zeitlos-gold rounded-md transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-luxury uppercase text-zeitlos-grey mb-1.5 font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zeitlos-cream border border-zeitlos-black/10 text-zeitlos-black text-xs px-4 py-2.5 focus:outline-none focus:border-zeitlos-gold rounded-md transition-all"
                    required
                  />
                </div>

                <div className="h-[1px] bg-zeitlos-black/5 my-4" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-luxury uppercase text-zeitlos-grey mb-1.5 font-semibold">
                      New Password (Optional)
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Leave blank to keep current"
                      className="w-full bg-zeitlos-cream border border-zeitlos-black/10 text-zeitlos-black text-xs px-4 py-2.5 focus:outline-none focus:border-zeitlos-gold rounded-md placeholder:text-zeitlos-grey transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-luxury uppercase text-zeitlos-grey mb-1.5 font-semibold">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Leave blank to keep current"
                      className="w-full bg-zeitlos-cream border border-zeitlos-black/10 text-zeitlos-black text-xs px-4 py-2.5 focus:outline-none focus:border-zeitlos-gold rounded-md placeholder:text-zeitlos-grey transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={updating}
                  className="px-10 py-3.5 bg-zeitlos-black text-white font-bold text-xs tracking-luxury uppercase hover:bg-zeitlos-gold hover:text-zeitlos-black transition-all duration-300 rounded-md shadow-md mt-6"
                >
                  {updating ? 'Updating Profile...' : 'Save Profile Changes'}
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
