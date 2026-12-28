import { supabase } from "./supabase";

export interface EventRegistration {
  id: string;
  event_name: string;
  team_name: string;
  team_id: string;
  abhiyantrix_id: string;
  member_name: string;
  member_email: string;
  is_leader: boolean;
  created_at: string;
}

export async function generateAbhiyantrixId(name: string): Promise<string> {
  const { data, error } = await supabase.rpc("generate_abhiyantrix_id", { user_name: name });
  if (error) throw error;
  return data as string;
}

export async function lookupByAbhiyantrixId(abhiyantrixId: string): Promise<{ name: string; email: string; abhiyantrix_id: string } | null> {
  const { data, error } = await supabase.rpc("lookup_by_abhiyantrix_id", { lookup_id: abhiyantrixId });
  if (error || !data || data.length === 0) return null;
  return data[0];
}

export async function registerTeamForEvent(
  eventName: string,
  teamName: string,
  leaderAbhiyantrixId: string,
  leaderName: string,
  members: { abhiyantrix_id: string; name: string; email: string }[]
): Promise<{ teamId: string }> {
  const { count } = await supabase
    .from("event_registrations")
    .select("team_id", { count: "exact", head: true })
    .eq("event_name", eventName)
    .eq("is_leader", true);

  const teamNum = ((count ?? 0) + 1).toString().padStart(3, "0");
  const eventCode = eventName.replace(/[^a-zA-Z]/g, "").substring(0, 4).toUpperCase();
  const teamId = `${eventCode}-T${teamNum}`;

  const rows = members.map((m) => ({
    event_name: eventName,
    team_name: teamName,
    team_id: teamId,
    abhiyantrix_id: m.abhiyantrix_id,
    member_name: m.name,
    member_email: m.email,
    is_leader: m.abhiyantrix_id === leaderAbhiyantrixId,
  }));

  const { error } = await supabase.from("event_registrations").insert(rows);
  if (error) throw error;

  return { teamId };
}

export interface TeamGroup {
  team_id: string;
  team_name: string;
  event_name: string;
  members: EventRegistration[];
}

export async function getMyTeamRegistrations(abhiyantrixId: string): Promise<TeamGroup[]> {
  const { data: myEntries } = await supabase
    .from("event_registrations")
    .select("team_id")
    .eq("abhiyantrix_id", abhiyantrixId);

  if (!myEntries || myEntries.length === 0) return [];

  const teamIds = [...new Set(myEntries.map((e) => e.team_id))];

  const { data: allMembers } = await supabase
    .from("event_registrations")
    .select("*")
    .in("team_id", teamIds);

  if (!allMembers) return [];

  const grouped = new Map<string, TeamGroup>();
  for (const row of allMembers) {
    if (!grouped.has(row.team_id)) {
      grouped.set(row.team_id, {
        team_id: row.team_id,
        team_name: row.team_name,
        event_name: row.event_name,
        members: [],
      });
    }
    grouped.get(row.team_id)!.members.push(row);
  }

  return Array.from(grouped.values());
}

export async function getRegisteredEvents(abhiyantrixId: string): Promise<string[]> {
  const { data } = await supabase
    .from("event_registrations")
    .select("event_name")
    .eq("abhiyantrix_id", abhiyantrixId);

  if (!data) return [];
  return [...new Set(data.map((r) => r.event_name))];
}

export async function leaveTeam(teamId: string, abhiyantrixId: string): Promise<void> {
  await supabase
    .from("event_registrations")
    .delete()
    .eq("team_id", teamId)
    .eq("abhiyantrix_id", abhiyantrixId);
}

export async function addMemberToTeam(
  teamId: string,
  eventName: string,
  teamName: string,
  member: { abhiyantrix_id: string; name: string; email: string }
): Promise<void> {
  const { error } = await supabase.from("event_registrations").insert({
    event_name: eventName,
    team_name: teamName,
    team_id: teamId,
    abhiyantrix_id: member.abhiyantrix_id,
    member_name: member.name,
    member_email: member.email,
    is_leader: false,
  });
  if (error) throw error;
}

export async function removeMemberFromTeam(teamId: string, abhiyantrixId: string): Promise<void> {
  await supabase
    .from("event_registrations")
    .delete()
    .eq("team_id", teamId)
    .eq("abhiyantrix_id", abhiyantrixId);
}
