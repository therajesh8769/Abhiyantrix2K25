import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Phone, Building2, GraduationCap, BookOpen, Calendar, LogOut, ArrowLeft, AlertCircle, Users, Trophy, Copy, Check, Trash2, Loader2, Pencil } from "lucide-react";
import { getMyTeamRegistrations, leaveTeam, type TeamGroup } from "../lib/eventRegistration";
import { TeamEditModal } from "../components/TeamEditModal";

export function ProfilePage() {
  const { user, profile, logout, loading, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [teamRegs, setTeamRegs] = useState<TeamGroup[]>([]);
  const [loadingTeams, setLoadingTeams] = useState(false);
  const [leavingTeamId, setLeavingTeamId] = useState<string | null>(null);
  const [editingTeam, setEditingTeam] = useState<TeamGroup | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    }
  }, [loading, user, navigate]);

  useEffect(() => {
    if (user && !profile) {
      refreshProfile();
    }
  }, [user, profile]);

  function refreshTeams() {
    if (profile?.abhiyantrix_id) {
      getMyTeamRegistrations(profile.abhiyantrix_id)
        .then((data) => {
          setTeamRegs(data);
          if (editingTeam) {
            const updated = data.find((t) => t.team_id === editingTeam.team_id);
            if (updated) setEditingTeam(updated);
            else setEditingTeam(null);
          }
        })
        .catch(console.error);
    }
  }

  useEffect(() => {
    if (profile?.abhiyantrix_id) {
      setLoadingTeams(true);
      getMyTeamRegistrations(profile.abhiyantrix_id)
        .then(setTeamRegs)
        .catch(console.error)
        .finally(() => setLoadingTeams(false));
    }
  }, [profile?.abhiyantrix_id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  function handleCopyId() {
    if (profile?.abhiyantrix_id) {
      navigator.clipboard.writeText(profile.abhiyantrix_id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  async function handleLeaveTeam(teamId: string) {
    if (!profile?.abhiyantrix_id) return;
    if (!window.confirm("Are you sure you want to leave this team? If you're the only member, the team will be deleted.")) return;
    setLeavingTeamId(teamId);
    try {
      await leaveTeam(teamId, profile.abhiyantrix_id);
      setTeamRegs((prev) => prev.filter((r) => r.team_id !== teamId));
    } catch (err) {
      console.error("Failed to leave team:", err);
    } finally {
      setLeavingTeamId(null);
    }
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,transparent_60%)]" />
        <div className="w-full max-w-md relative z-10 text-center">
          <div className="bg-white/[0.04] backdrop-blur-md border border-blue-500/20 rounded-2xl p-8">
            <AlertCircle size={40} className="text-yellow-400 mx-auto mb-4" />
            <h2 className="text-xl font-orbitron font-bold text-white mb-2">Profile Not Found</h2>
            <p className="text-gray-400 text-sm mb-4">Your profile data could not be loaded. This can happen if registration was interrupted.</p>
            <div className="space-y-3">
              <button onClick={handleLogout} className="block w-full py-2.5 border border-red-500/30 text-red-400 rounded-lg hover:border-red-400/60 transition-all text-sm">
                Logout & Register Again
              </button>
              <Link to="/" className="block w-full py-2.5 border border-blue-500/30 text-gray-300 rounded-lg hover:border-blue-400/60 transition-all text-sm">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 py-12 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,transparent_60%)]" />

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-400/60 rounded-lg transition-all"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>

        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-3xl font-bold font-orbitron">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-2xl font-orbitron font-bold text-white">{profile.name}</h1>
          <p className="text-gray-400 text-sm mt-1">{profile.email}</p>
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
            <span className="text-xs text-gray-400 uppercase tracking-wider">Abhiyantrix ID</span>
            <span className="text-cyan-400 font-mono font-bold">{profile.abhiyantrix_id}</span>
            <button onClick={handleCopyId} className="p-1 hover:bg-white/10 rounded transition-colors">
              {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} className="text-gray-400" />}
            </button>
          </div>
        </div>

        <div className="bg-white/[0.04] backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 md:p-8 mb-6">
          <h2 className="text-lg font-orbitron font-semibold text-blue-400 mb-5">Profile Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: <User size={16} />, label: "Name", value: profile.name },
              { icon: <Mail size={16} />, label: "Email", value: profile.email },
              { icon: <Phone size={16} />, label: "Phone", value: profile.phone },
              { icon: <Building2 size={16} />, label: "College", value: profile.college },
              { icon: <GraduationCap size={16} />, label: "Year", value: profile.year },
              { icon: <BookOpen size={16} />, label: "Branch", value: profile.branch },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 p-3 bg-white/[0.03] rounded-lg border border-blue-500/10">
                <span className="text-blue-400 mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{item.label}</p>
                  <p className="text-sm text-gray-200">{item.value || "—"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/[0.04] backdrop-blur-md border border-blue-500/20 rounded-2xl p-6 md:p-8">
          <h2 className="text-lg font-orbitron font-semibold text-blue-400 mb-5 flex items-center gap-2">
            <Calendar size={18} />
            Event Registrations
          </h2>

          {loadingTeams ? (
            <div className="flex justify-center py-8">
              <div className="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : teamRegs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 text-sm">You haven't registered for any events yet.</p>
              <Link to="/#events" className="inline-block mt-3 text-blue-400 hover:text-blue-300 text-sm transition-colors">
                Browse Events
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {teamRegs.map((reg) => (
                <div key={reg.team_id} className="bg-white/[0.03] rounded-xl border border-blue-500/10 overflow-hidden">
                  <div className="p-4 border-b border-white/5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-white font-semibold text-sm">{reg.event_name}</h3>
                        <p className="text-gray-400 text-xs mt-0.5">Team: {reg.team_name}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">{reg.team_id}</span>
                        {reg.members.some((m) => m.is_leader && m.abhiyantrix_id === profile.abhiyantrix_id) && (
                          <button
                            onClick={() => setEditingTeam(reg)}
                            className="p-1.5 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                            title="Edit Members"
                          >
                            <Pencil size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => handleLeaveTeam(reg.team_id)}
                          disabled={leavingTeamId === reg.team_id}
                          className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors disabled:opacity-50"
                          title="Leave Team"
                        >
                          {leavingTeamId === reg.team_id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Users size={12} />
                      Team Members
                    </p>
                    <div className="space-y-2">
                      {reg.members.map((member) => (
                        <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg bg-white/[0.02]">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${member.is_leader ? "bg-yellow-500/20 text-yellow-400" : "bg-blue-500/20 text-blue-400"}`}>
                            {member.member_name.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-200 truncate">
                              {member.member_name}
                              {member.is_leader && (
                                <span className="ml-2 text-[10px] text-yellow-400 bg-yellow-400/10 px-1.5 py-0.5 rounded-full inline-flex items-center gap-0.5">
                                  <Trophy size={8} />
                                  Leader
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-gray-500 font-mono">{member.abhiyantrix_id}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {editingTeam && profile && (
          <TeamEditModal
            isOpen={true}
            onClose={() => setEditingTeam(null)}
            team={editingTeam}
            currentUserAbhiyantrixId={profile.abhiyantrix_id}
            onUpdate={refreshTeams}
          />
        )}
      </div>
    </div>
  );
}
