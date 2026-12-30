// The commands every profile has: `tab:new:<profile>` and the like.
export const profileCommandBases = ['window:new', 'tab:new', 'pane:splitRight', 'pane:splitDown'] as const;

export type ProfileCommandBase = (typeof profileCommandBases)[number];

/**
 * Reads a command such as `tab:new:work` as the command and the profile it
 * names, when that profile is one of `profiles`. Profile names may hold
 * colons themselves, so the name is whatever follows the command.
 */
export const parseProfileCommand = (
  command: string,
  profiles: string[]
): {base: ProfileCommandBase; profile: string} | null => {
  for (const base of profileCommandBases) {
    if (command.startsWith(`${base}:`)) {
      const profile = command.slice(base.length + 1);
      return profiles.includes(profile) ? {base, profile} : null;
    }
  }
  return null;
};
