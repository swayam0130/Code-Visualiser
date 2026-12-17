import React from "react";
import { useLocation } from "react-router-dom";
import { Award, Zap, Coins, Flame, Eye, Bug, CheckCircle } from "lucide-react";

const Profile = () => {
  const location = useLocation();
  const initials = location.state?.userInitials || "AN";

  // Mock data representing your new User.js fields
  const user = {
    name: "Anuradha Nayak",
    xp: 1250,
    streak: 5,
    coins: 450,
    stats: { visualized: 14, debugged: 7, understood: 10 }
  };

  return (
    <div style={styles.container}>
      {/* Top Profile Header */}
      <div style={styles.glassCard}>
        <div style={styles.avatarLarge}>{initials}</div>
        <h2 style={styles.nameText}>{user.name}</h2>
        <div style={styles.badgeRow}>
          <BadgeChip icon={<Zap size={14}/>} label={`${user.xp} XP`} color="#6366f1" />
          <BadgeChip icon={<Flame size={14}/>} label={`${user.streak} Day Streak`} color="#f59e0b" />
          <BadgeChip icon={<Coins size={14}/>} label={`${user.coins} Coins`} color="#fbbf24" />
        </div>
      </div>

      {/* Stats and Progress */}
      <div style={styles.statsGrid}>
        <StatItem icon={<Eye color="#6366f1"/>} label="Visualized" count={user.stats.visualized} />
        <StatItem icon={<Bug color="#a855f7"/>} label="Debugged" count={user.stats.debugged} />
        <StatItem icon={<CheckCircle color="#10b981"/>} label="Mastered" count={user.stats.understood} />
      </div>

      {/* Creative Badges Section */}
      <div style={styles.glassCard}>
        <h3 style={styles.sectionTitle}>Unlocked Achievements</h3>
        <div style={styles.badgeGrid}>
          <BadgeBox icon="🚀" name="Early Adopter" />
          <BadgeBox icon="🧩" name="Logic Pro" />
          <BadgeBox icon="⚡" name="Fast Learner" />
          <BadgeBox icon="🔒" name="???" locked />
        </div>
      </div>
    </div>
  );
};

// Sub-components for cleaner code
const BadgeChip = ({ icon, label, color }) => (
  <div style={{...styles.chip, border: `1px solid ${color}`, color}}>{icon} {label}</div>
);

const StatItem = ({ icon, label, count }) => (
  <div style={styles.statItem}>
    {icon}
    <div>
      <div style={styles.statCount}>{count}</div>
      <div style={styles.statLabel}>{label}</div>
    </div>
  </div>
);

const BadgeBox = ({ icon, name, locked }) => (
  <div style={{...styles.badgeBox, opacity: locked ? 0.3 : 1}}>
    <div style={styles.badgeIcon}>{icon}</div>
    <div style={styles.badgeName}>{name}</div>
  </div>
);

const styles = {
  container: { backgroundColor: "#0F0F0F", minHeight: "100vh", padding: "40px 8%", color: "#FFF", fontFamily: "Inter, sans-serif" },
  glassCard: { backgroundColor: "rgba(30, 30, 30, 0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: "24px", padding: "30px", marginBottom: "30px", textAlign: "center" },
  avatarLarge: { width: "100px", height: "100px", borderRadius: "30px", background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "36px", fontWeight: "800", margin: "0 auto 20px" },
  nameText: { fontSize: "28px", fontWeight: "700", marginBottom: "15px" },
  badgeRow: { display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" },
  chip: { padding: "6px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "30px" },
  statItem: { backgroundColor: "#181818", padding: "20px", borderRadius: "20px", border: "1px solid #333", display: "flex", alignItems: "center", gap: "15px" },
  statCount: { fontSize: "24px", fontWeight: "700" },
  statLabel: { fontSize: "13px", color: "#888" },
  sectionTitle: { textAlign: "left", fontSize: "18px", marginBottom: "20px", color: "#BBB" },
  badgeGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "15px" },
  badgeBox: { textAlign: "center", backgroundColor: "#111", padding: "15px", borderRadius: "16px", border: "1px solid #222" },
  badgeIcon: { fontSize: "30px", marginBottom: "8px" },
  badgeName: { fontSize: "12px", color: "#888" }
};

export default Profile;