import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, UserPlus, Trash2, Loader2, CheckCircle, AlertCircle, Users, Trophy } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { lookupByAbhiyantrixId, registerTeamForEvent } from "../lib/eventRegistration";

interface MemberEntry {
  abhiyantrix_id: string;
  name: string;
  email: string;
}

interface EventRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventName: string;
  onSuccess: () => void;
}

export function EventRegistrationModal({ isOpen, onClose, eventName, onSuccess }: EventRegistrationModalProps) {
  const { profile } = useAuth();
  const [teamName, setTeamName] = useState("");
  const [searchId, setSearchId] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [members, setMembers] = useState<MemberEntry[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [resultTeamId, setResultTeamId] = useState("");

  if (!isOpen || !profile) return null;

  const leader: MemberEntry = {
    abhiyantrix_id: profile.abhiyantrix_id,
    name: profile.name,
    email: profile.email,
  };

  async function handleSearchMember() {
    const id = searchId.trim().toUpperCase();
    if (!id) return;

    if (id === profile!.abhiyantrix_id) {
      setSearchError("You are already the team leader");
      return;
    }
    if (members.some((m) => m.abhiyantrix_id === id)) {
      setSearchError("Member already added");
      return;
    }

    setSearching(true);
    setSearchError("");

    try {
      const result = await lookupByAbhiyantrixId(id);
      if (!result) {
        setSearchError("No participant found with this ID");
      } else {
        setMembers([...members, { abhiyantrix_id: result.abhiyantrix_id, name: result.name, email: result.email }]);
        setSearchId("");
      }
    } catch {
      setSearchError("Error looking up ID");
    } finally {
      setSearching(false);
    }
  }

  function removeMember(id: string) {
    setMembers(members.filter((m) => m.abhiyantrix_id !== id));
  }

  async function handleSubmit() {
    if (!teamName.trim()) {
      setError("Please enter a team name");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const allMembers = [leader, ...members];
      const result = await registerTeamForEvent(
        eventName,
        teamName.trim(),
        profile!.abhiyantrix_id,
        profile!.name,
        allMembers
      );
      setResultTeamId(result.teamId);
      setSuccess(true);
      onSuccess();
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e?.message || JSON.stringify(err));
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setTeamName("");
    setSearchId("");
    setMembers([]);
    setError("");
    setSearchError("");
    setSuccess(false);
    setResultTeamId("");
    onClose();
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-gradient-to-b from-gray-900 to-black border border-blue-500/30 rounded-2xl p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={20} className="text-gray-400" />
          </button>

          {success ? (
            <div className="text-center py-8">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-orbitron font-bold text-white mb-2">Registration Successful!</h3>
              <p className="text-gray-400 text-sm mb-2">Your team has been registered for</p>
              <p className="text-blue-400 font-bold text-lg mb-4">{eventName}</p>
              <div className="bg-white/5 rounded-lg p-4 border border-blue-500/20 mb-6">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Team ID</p>
                <p className="text-cyan-400 font-mono font-bold text-lg">{resultTeamId}</p>
                <p className="text-xs text-gray-500 mt-1">Team: {teamName}</p>
              </div>
              <button
                onClick={handleClose}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h3 className="text-xl font-orbitron font-bold text-white mb-1">Register for Event</h3>
                <p className="text-blue-400 font-medium text-sm">{eventName}</p>
              </div>

              <div className="mb-5">
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Team Name *</label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter your team name"
                  className="w-full px-4 py-2.5 bg-white/5 border border-blue-500/20 rounded-lg text-white text-sm placeholder:text-gray-600 focus:border-blue-400/60 focus:outline-none transition-colors"
                />
              </div>

              <div className="mb-5">
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Trophy size={12} className="text-yellow-400" />
                  Team Leader (You)
                </label>
                <div className="flex items-center gap-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{profile.name}</p>
                    <p className="text-blue-400 text-xs font-mono">{profile.abhiyantrix_id}</p>
                  </div>
                  <span className="text-xs text-yellow-400 font-medium px-2 py-0.5 bg-yellow-400/10 rounded-full">Leader</span>
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Users size={12} />
                  Add Team Members
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={searchId}
                    onChange={(e) => { setSearchId(e.target.value.toUpperCase()); setSearchError(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") handleSearchMember(); }}
                    placeholder="Enter Abhiyantrix ID (e.g. ABH2027RAH001)"
                    className="flex-1 px-4 py-2.5 bg-white/5 border border-blue-500/20 rounded-lg text-white text-sm placeholder:text-gray-600 focus:border-blue-400/60 focus:outline-none transition-colors font-mono"
                  />
                  <button
                    onClick={handleSearchMember}
                    disabled={searching || !searchId.trim()}
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    {searching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
                  </button>
                </div>
                {searchError && (
                  <p className="text-red-400 text-xs mb-3 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {searchError}
                  </p>
                )}

                {members.length > 0 && (
                  <div className="space-y-2">
                    {members.map((member) => (
                      <div key={member.abhiyantrix_id} className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg">
                        <div className="w-8 h-8 rounded-full bg-cyan-600/50 flex items-center justify-center text-white text-xs font-bold">
                          {member.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium truncate">{member.name}</p>
                          <p className="text-gray-400 text-xs font-mono">{member.abhiyantrix_id}</p>
                        </div>
                        <button
                          onClick={() => removeMember(member.abhiyantrix_id)}
                          className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {members.length === 0 && (
                  <div className="text-center py-4 border border-dashed border-white/10 rounded-lg">
                    <UserPlus size={20} className="text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-500 text-xs">Add team members using their Abhiyantrix ID</p>
                  </div>
                )}
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm flex items-center gap-2">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleClose}
                  className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-medium transition-colors border border-white/10"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !teamName.trim()}
                  className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-gray-700 disabled:to-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>Register Team</>
                  )}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
