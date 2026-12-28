import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, Trash2, Loader2, AlertCircle, Users, Trophy, UserPlus } from "lucide-react";
import { lookupByAbhiyantrixId, addMemberToTeam, removeMemberFromTeam, type TeamGroup } from "../lib/eventRegistration";

interface TeamEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  team: TeamGroup;
  currentUserAbhiyantrixId: string;
  onUpdate: () => void;
}

export function TeamEditModal({ isOpen, onClose, team, currentUserAbhiyantrixId, onUpdate }: TeamEditModalProps) {
  const [searchId, setSearchId] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  if (!isOpen) return null;

  async function handleSearchAndAdd() {
    const id = searchId.trim().toUpperCase();
    if (!id) return;

    if (team.members.some((m) => m.abhiyantrix_id === id)) {
      setSearchError("Already in this team");
      return;
    }

    setSearching(true);
    setSearchError("");

    try {
      const result = await lookupByAbhiyantrixId(id);
      if (!result) {
        setSearchError("No participant found with this ID");
        return;
      }

      setAdding(true);
      await addMemberToTeam(team.team_id, team.event_name, team.team_name, {
        abhiyantrix_id: result.abhiyantrix_id,
        name: result.name,
        email: result.email,
      });
      setSearchId("");
      onUpdate();
    } catch {
      setSearchError("Failed to add member");
    } finally {
      setSearching(false);
      setAdding(false);
    }
  }

  async function handleRemove(abhiyantrixId: string) {
    if (!window.confirm("Remove this member from the team?")) return;
    setRemoving(abhiyantrixId);
    try {
      await removeMemberFromTeam(team.team_id, abhiyantrixId);
      onUpdate();
    } catch {
      setSearchError("Failed to remove member");
    } finally {
      setRemoving(null);
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-md max-h-[80vh] overflow-y-auto bg-gradient-to-b from-gray-900 to-black border border-blue-500/30 rounded-2xl p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 transition-colors">
            <X size={20} className="text-gray-400" />
          </button>

          <div className="mb-5">
            <h3 className="text-lg font-orbitron font-bold text-white mb-0.5">Edit Team Members</h3>
            <p className="text-blue-400 text-sm">{team.event_name}</p>
            <p className="text-gray-400 text-xs mt-1">Team: {team.team_name} ({team.team_id})</p>
          </div>

          <div className="mb-5">
            <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Users size={12} />
              Current Members ({team.members.length})
            </label>
            <div className="space-y-2">
              {team.members.map((member) => (
                <div key={member.abhiyantrix_id} className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${member.is_leader ? "bg-yellow-500/20 text-yellow-400" : "bg-blue-500/20 text-blue-400"}`}>
                    {member.member_name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {member.member_name}
                      {member.is_leader && (
                        <span className="ml-2 text-[10px] text-yellow-400 bg-yellow-400/10 px-1.5 py-0.5 rounded-full">
                          <Trophy size={8} className="inline mr-0.5" />
                          Leader
                        </span>
                      )}
                    </p>
                    <p className="text-gray-400 text-xs font-mono">{member.abhiyantrix_id}</p>
                  </div>
                  {!member.is_leader && (
                    <button
                      onClick={() => handleRemove(member.abhiyantrix_id)}
                      disabled={removing === member.abhiyantrix_id}
                      className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {removing === member.abhiyantrix_id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <UserPlus size={12} />
              Add Member
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={searchId}
                onChange={(e) => { setSearchId(e.target.value.toUpperCase()); setSearchError(""); }}
                onKeyDown={(e) => { if (e.key === "Enter") handleSearchAndAdd(); }}
                placeholder="Enter Abhiyantrix ID"
                className="flex-1 px-4 py-2.5 bg-white/5 border border-blue-500/20 rounded-lg text-white text-sm placeholder:text-gray-600 focus:border-blue-400/60 focus:outline-none transition-colors font-mono"
              />
              <button
                onClick={handleSearchAndAdd}
                disabled={searching || adding || !searchId.trim()}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                {searching || adding ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
              </button>
            </div>
            {searchError && (
              <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                <AlertCircle size={12} />
                {searchError}
              </p>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-medium transition-colors border border-white/10"
          >
            Done
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
