import { useState } from "react";

const API_URL = "/api/generate"; // Vercel serverless endpoint

const GlowOrb = ({ color, size, top, left, right, bottom, blur }) => (
  <div style={{
    position: "fixed", top, left, right, bottom,
    width: size, height: size, borderRadius: "50%",
    background: color, filter: `blur(${blur})`,
    opacity: 0.15, pointerEvents: "none", zIndex: 0,
  }} />
);

const Loader = ({ progress, stage }) => (
  <div style={{ display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"24px",padding:"48px" }}>
    <div style={{ position:"relative",width:"80px",height:"80px" }}>
      <div style={{ width:"80px",height:"80px",borderRadius:"50%",border:"2px solid rgba(255,255,255,0.05)",borderTop:"2px solid #F59E0B",animation:"spin 1s linear infinite",position:"absolute" }} />
      <div style={{ width:"60px",height:"60px",borderRadius:"50%",border:"2px solid rgba(255,255,255,0.05)",borderBottom:"2px solid #EF4444",animation:"spin 1.5s linear infinite reverse",position:"absolute",top:"10px",left:"10px" }} />
      <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px" }}>⚡</div>
    </div>
    <div style={{ textAlign:"center" }}>
      <p style={{ color:"#F59E0B",fontFamily:"'Outfit',sans-serif",fontSize:"13px",fontWeight:600,letterSpacing:"2px",textTransform:"uppercase",marginBottom:"12px" }}>{stage}</p>
      <div style={{ width:"280px",height:"4px",background:"rgba(255,255,255,0.05)",borderRadius:"99px",overflow:"hidden" }}>
        <div style={{ height:"100%",width:`${progress}%`,background:"linear-gradient(90deg,#F59E0B,#EF4444)",borderRadius:"99px",transition:"width 0.5s ease",boxShadow:"0 0 12px rgba(245,158,11,0.6)" }} />
      </div>
      <p style={{ color:"rgba(255,255,255,0.3)",fontSize:"12px",marginTop:"8px",fontFamily:"'Outfit',sans-serif" }}>{progress}% complete</p>
    </div>
    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
  </div>
);

const VideoCard = ({ video }) => (
  <div style={{ background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.05)",borderRadius:"16px",overflow:"hidden",backdropFilter:"blur(20px)",transition:"all 0.3s ease",cursor:"pointer" }}
    onMouseEnter={e=>{ e.currentTarget.style.border="1px solid rgba(245,158,11,0.3)"; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 20px 40px rgba(0,0,0,0.4)"; }}
    onMouseLeave={e=>{ e.currentTarget.style.border="1px solid rgba(255,255,255,0.05)"; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
  >
    <div style={{ height:"140px",background:"linear-gradient(135deg,rgba(245,158,11,0.1),rgba(239,68,68,0.1))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"32px" }}>🎬</div>
    <div style={{ padding:"16px" }}>
      <p style={{ color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"14px",fontWeight:600,marginBottom:"4px" }}>{video.topic}</p>
      <p style={{ color:"rgba(255,255,255,0.3)",fontSize:"12px",fontFamily:"'Outfit',sans-serif" }}>{video.format} • {video.date}</p>
    </div>
  </div>
);

export default function ViralForgeAI() {
  const [tab, setTab]               = useState("studio");
  const [authMode, setAuthMode]     = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail]           = useState("");
  const [password, setPassword]     = useState("");
  const [topic, setTopic]           = useState("");
  const [format, setFormat]         = useState("9:16");
  const [voice, setVoice]           = useState("Deep Cinematic");
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress]     = useState(0);
  const [stage, setStage]           = useState("");
  const [videoUrl, setVideoUrl]     = useState(null);
  const [error, setError]           = useState(null);
  const [library, setLibrary]       = useState([
    { id:1, topic:"5 AI Tools That Will Replace You", format:"9:16 Short", date:"Today" },
    { id:2, topic:"How Billionaires Think Differently", format:"16:9 Video", date:"Yesterday" },
    { id:3, topic:"The Dark Truth About Success", format:"9:16 Short", date:"2 days ago" },
  ]);

  const fakeStages = [
    { label:"Crafting viral script with Groq AI...", pct:20 },
    { label:"Generating voiceover with Edge-TTS...", pct:40 },
    { label:"Fetching HD stock footage from Pexels...", pct:60 },
    { label:"Rendering final video...", pct:80 },
    { label:"Uploading to cloud...", pct:95 },
  ];

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    setVideoUrl(null);
    setError(null);

    // Show fake progress while API processes
    let i = 0;
    const interval = setInterval(() => {
      if (i < fakeStages.length) {
        setStage(fakeStages[i].label);
        setProgress(fakeStages[i].pct);
        i++;
      }
    }, 3000);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, voice, format }),
      });
      const data = await res.json();
      clearInterval(interval);

      if (data.success) {
        setProgress(100);
        setStage("🎉 Your video is ready!");
        setVideoUrl(data.video_url);
        setLibrary(prev => [{ id:Date.now(), topic, format:`${format} Short`, date:"Just now" }, ...prev]);
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      clearInterval(interval);
      setError("Network error. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const inputStyle = {
    width:"100%", background:"rgba(255,255,255,0.03)",
    border:"1px solid rgba(255,255,255,0.08)", borderRadius:"12px",
    color:"white", fontFamily:"'Outfit',sans-serif", fontSize:"15px",
    padding:"14px 16px", outline:"none", boxSizing:"border-box",
    transition:"border 0.2s ease",
  };

  if (!isLoggedIn) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <div style={{ minHeight:"100vh",background:"#050505",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden",fontFamily:"'Outfit',sans-serif" }}>
          <GlowOrb color="radial-gradient(circle,#F59E0B,transparent)" size="600px" top="-200px" left="-150px" blur="80px" />
          <GlowOrb color="radial-gradient(circle,#EF4444,transparent)" size="500px" bottom="-150px" right="-100px" blur="80px" />

          <div style={{ background:"rgba(255,255,255,0.02)",backdropFilter:"blur(40px)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:"24px",padding:"48px",width:"420px",position:"relative",zIndex:1,boxShadow:"0 40px 80px rgba(0,0,0,0.6)" }}>
            <div style={{ textAlign:"center",marginBottom:"36px" }}>
              <div style={{ display:"inline-flex",alignItems:"center",gap:"10px",marginBottom:"12px" }}>
                <div style={{ width:"40px",height:"40px",borderRadius:"10px",background:"linear-gradient(135deg,#F59E0B,#EF4444)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",boxShadow:"0 0 20px rgba(245,158,11,0.4)" }}>⚡</div>
                <span style={{ fontSize:"22px",fontWeight:800,color:"white",letterSpacing:"-0.5px" }}>
                  ViralForge <span style={{ background:"linear-gradient(90deg,#F59E0B,#EF4444)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>AI</span>
                </span>
              </div>
              <p style={{ color:"rgba(255,255,255,0.4)",fontSize:"14px" }}>{authMode==="login"?"Welcome back, Creator":"Join the elite creators"}</p>
            </div>

            <button style={{ width:"100%",padding:"14px",borderRadius:"12px",border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.04)",color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"15px",fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:"10px",marginBottom:"20px" }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.07)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.04)"}
            >
              <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>
              Continue with Google
            </button>

            <div style={{ display:"flex",alignItems:"center",gap:"12px",marginBottom:"20px" }}>
              <div style={{ flex:1,height:"1px",background:"rgba(255,255,255,0.06)" }} />
              <span style={{ color:"rgba(255,255,255,0.2)",fontSize:"12px" }}>or</span>
              <div style={{ flex:1,height:"1px",background:"rgba(255,255,255,0.06)" }} />
            </div>

            <div style={{ display:"flex",flexDirection:"column",gap:"12px" }}>
              <input type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} style={inputStyle}
                onFocus={e=>e.target.style.border="1px solid rgba(245,158,11,0.4)"}
                onBlur={e=>e.target.style.border="1px solid rgba(255,255,255,0.08)"}
              />
              <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={inputStyle}
                onFocus={e=>e.target.style.border="1px solid rgba(245,158,11,0.4)"}
                onBlur={e=>e.target.style.border="1px solid rgba(255,255,255,0.08)"}
              />
            </div>

            <button onClick={()=>setIsLoggedIn(true)} style={{ width:"100%",padding:"15px",marginTop:"20px",borderRadius:"12px",border:"none",background:"linear-gradient(135deg,#F59E0B,#EF4444)",color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:700,cursor:"pointer",boxShadow:"0 0 30px rgba(245,158,11,0.3)",transition:"all 0.2s ease" }}
              onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 0 40px rgba(245,158,11,0.5)"; }}
              onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 0 30px rgba(245,158,11,0.3)"; }}
            >{authMode==="login"?"Sign In →":"Create Account →"}</button>

            <p style={{ textAlign:"center",marginTop:"20px",color:"rgba(255,255,255,0.3)",fontSize:"13px" }}>
              {authMode==="login"?"No account? ":"Already have one? "}
              <span onClick={()=>setAuthMode(authMode==="login"?"signup":"login")} style={{ color:"#F59E0B",cursor:"pointer" }}>
                {authMode==="login"?"Sign up free":"Sign in"}
              </span>
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <div style={{ minHeight:"100vh",background:"#050505",fontFamily:"'Outfit',sans-serif",position:"relative",overflow:"hidden" }}>
        <GlowOrb color="radial-gradient(circle,#F59E0B,transparent)" size="700px" top="-250px" left="-200px" blur="100px" />
        <GlowOrb color="radial-gradient(circle,#EF4444,transparent)" size="600px" bottom="-200px" right="-150px" blur="100px" />

        <nav style={{ position:"sticky",top:0,zIndex:100,background:"rgba(5,5,5,0.8)",backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.04)",padding:"0 32px",height:"64px",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <div style={{ display:"flex",alignItems:"center",gap:"10px" }}>
            <div style={{ width:"32px",height:"32px",borderRadius:"8px",background:"linear-gradient(135deg,#F59E0B,#EF4444)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"16px",boxShadow:"0 0 16px rgba(245,158,11,0.4)" }}>⚡</div>
            <span style={{ fontSize:"18px",fontWeight:800,color:"white",letterSpacing:"-0.5px" }}>
              ViralForge <span style={{ background:"linear-gradient(90deg,#F59E0B,#EF4444)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>AI</span>
            </span>
          </div>
          <div style={{ display:"flex",gap:"8px" }}>
            {["studio","library"].map(t=>(
              <button key={t} onClick={()=>setTab(t)} style={{ padding:"8px 20px",borderRadius:"8px",border:"none",background:tab===t?"rgba(245,158,11,0.15)":"transparent",color:tab===t?"#F59E0B":"rgba(255,255,255,0.4)",fontFamily:"'Outfit',sans-serif",fontSize:"14px",fontWeight:600,cursor:"pointer",transition:"all 0.2s ease" }}>
                {t==="studio"?"🎬 Studio":"📚 Library"}
              </button>
            ))}
          </div>
          <div style={{ display:"flex",alignItems:"center",gap:"12px" }}>
            <div style={{ background:"linear-gradient(135deg,rgba(245,158,11,0.2),rgba(239,68,68,0.2))",border:"1px solid rgba(245,158,11,0.3)",borderRadius:"8px",padding:"6px 14px",color:"#F59E0B",fontSize:"13px",fontWeight:600 }}>⚡ Free</div>
            <div style={{ width:"36px",height:"36px",borderRadius:"50%",background:"linear-gradient(135deg,#F59E0B,#EF4444)",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:"14px",fontWeight:700,cursor:"pointer" }}>C</div>
          </div>
        </nav>

        <main style={{ maxWidth:"1100px",margin:"0 auto",padding:"40px 24px",position:"relative",zIndex:1 }}>
          {tab==="studio" && (
            <div>
              <div style={{ marginBottom:"40px" }}>
                <h1 style={{ fontSize:"clamp(28px,4vw,48px)",fontWeight:900,color:"white",letterSpacing:"-1px",lineHeight:1.1,marginBottom:"12px" }}>
                  Create Your Next<br />
                  <span style={{ background:"linear-gradient(90deg,#F59E0B,#EF4444)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Viral Masterpiece</span>
                </h1>
                <p style={{ color:"rgba(255,255,255,0.35)",fontSize:"16px" }}>100% Free — Groq AI + Edge-TTS + Pexels</p>
              </div>

              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px" }}>
                {/* Config */}
                <div style={{ background:"rgba(255,255,255,0.02)",backdropFilter:"blur(40px)",border:"1px solid rgba(255,255,255,0.05)",borderRadius:"20px",padding:"28px" }}>
                  <h2 style={{ color:"white",fontSize:"16px",fontWeight:700,marginBottom:"24px" }}>🎯 Video Configuration</h2>

                  <div style={{ marginBottom:"20px" }}>
                    <label style={{ color:"rgba(255,255,255,0.5)",fontSize:"12px",fontWeight:600,letterSpacing:"1px",textTransform:"uppercase",display:"block",marginBottom:"10px" }}>Video Topic</label>
                    <textarea value={topic} onChange={e=>setTopic(e.target.value)}
                      placeholder="e.g. 5 Habits of Millionaires..."
                      rows={5} style={{ ...inputStyle,resize:"vertical",lineHeight:1.6 }}
                      onFocus={e=>e.target.style.border="1px solid rgba(245,158,11,0.4)"}
                      onBlur={e=>e.target.style.border="1px solid rgba(255,255,255,0.08)"}
                    />
                  </div>

                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"28px" }}>
                    <div>
                      <label style={{ color:"rgba(255,255,255,0.5)",fontSize:"12px",fontWeight:600,letterSpacing:"1px",textTransform:"uppercase",display:"block",marginBottom:"10px" }}>Format</label>
                      <select value={format} onChange={e=>setFormat(e.target.value)}
                        style={{ ...inputStyle,appearance:"none",cursor:"pointer" }}
                        onFocus={e=>e.target.style.border="1px solid rgba(245,158,11,0.4)"}
                        onBlur={e=>e.target.style.border="1px solid rgba(255,255,255,0.08)"}
                      >
                        <option value="9:16">📱 9:16 Shorts</option>
                        <option value="16:9">🖥️ 16:9 Video</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ color:"rgba(255,255,255,0.5)",fontSize:"12px",fontWeight:600,letterSpacing:"1px",textTransform:"uppercase",display:"block",marginBottom:"10px" }}>AI Voice</label>
                      <select value={voice} onChange={e=>setVoice(e.target.value)}
                        style={{ ...inputStyle,appearance:"none",cursor:"pointer" }}
                        onFocus={e=>e.target.style.border="1px solid rgba(245,158,11,0.4)"}
                        onBlur={e=>e.target.style.border="1px solid rgba(255,255,255,0.08)"}
                      >
                        <option>Deep Cinematic</option>
                        <option>Energetic Hype</option>
                        <option>Calm Narrator</option>
                        <option>British Authority</option>
                        <option>Female Inspire</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <div style={{ background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.3)",borderRadius:"10px",padding:"12px",marginBottom:"16px",color:"#EF4444",fontSize:"13px" }}>
                      ⚠️ {error}
                    </div>
                  )}

                  <button onClick={handleGenerate} disabled={isGenerating||!topic.trim()}
                    style={{ width:"100%",padding:"18px",borderRadius:"14px",border:"none",background:isGenerating||!topic.trim()?"rgba(255,255,255,0.05)":"linear-gradient(135deg,#F59E0B,#EF4444)",color:isGenerating||!topic.trim()?"rgba(255,255,255,0.2)":"white",fontFamily:"'Outfit',sans-serif",fontSize:"17px",fontWeight:800,cursor:isGenerating||!topic.trim()?"not-allowed":"pointer",boxShadow:isGenerating||!topic.trim()?"none":"0 0 40px rgba(245,158,11,0.4)",transition:"all 0.3s ease" }}
                    onMouseEnter={e=>{ if(!isGenerating&&topic.trim()){ e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 0 60px rgba(245,158,11,0.6)"; } }}
                    onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)"; }}
                  >
                    {isGenerating?"⚙️ Forging Your Video...":"⚡ Generate Masterpiece"}
                  </button>
                  <p style={{ color:"rgba(255,255,255,0.2)",fontSize:"11px",textAlign:"center",marginTop:"12px" }}>
                    🆓 100% Free — Groq + Edge-TTS + Pexels
                  </p>
                </div>

                {/* Output */}
                <div style={{ background:"rgba(255,255,255,0.02)",backdropFilter:"blur(40px)",border:"1px solid rgba(255,255,255,0.05)",borderRadius:"20px",overflow:"hidden",minHeight:"400px",display:"flex",flexDirection:"column" }}>
                  <div style={{ padding:"20px 28px",borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
                    <h2 style={{ color:"white",fontSize:"16px",fontWeight:700 }}>🎬 Output Player</h2>
                  </div>
                  <div style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
                    {isGenerating && <Loader progress={progress} stage={stage} />}
                    {!isGenerating && !videoUrl && (
                      <div style={{ textAlign:"center",padding:"48px" }}>
                        <div style={{ fontSize:"48px",marginBottom:"16px",opacity:0.3 }}>🎬</div>
                        <p style={{ color:"rgba(255,255,255,0.2)",fontSize:"14px" }}>Your video will appear here</p>
                      </div>
                    )}
                    {!isGenerating && videoUrl && (
                      <div style={{ width:"100%",padding:"20px" }}>
                        <video controls src={videoUrl} style={{ width:"100%",borderRadius:"12px",background:"#000",boxShadow:"0 0 40px rgba(0,0,0,0.6)" }} />
                        <div style={{ display:"flex",gap:"12px",marginTop:"16px" }}>
                          <a href={videoUrl} download="viralforge.mp4" style={{ flex:1,padding:"12px",borderRadius:"10px",background:"linear-gradient(135deg,#F59E0B,#EF4444)",color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"14px",fontWeight:700,cursor:"pointer",textAlign:"center",textDecoration:"none",boxShadow:"0 0 20px rgba(245,158,11,0.3)",display:"flex",alignItems:"center",justifyContent:"center",gap:"6px" }}>
                            ⬇️ Download MP4
                          </a>
                          <button style={{ flex:1,padding:"12px",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.03)",color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"14px",fontWeight:600,cursor:"pointer" }}>
                            🚀 Publish
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"16px",marginTop:"24px" }}>
                {[
                  { label:"Videos Generated", value:"2,847", icon:"🎬" },
                  { label:"Hours Saved", value:"1,240+", icon:"⏱️" },
                  { label:"Views Earned", value:"8.2M", icon:"👁️" },
                  { label:"Money Saved", value:"$0", icon:"💰" },
                ].map(stat=>(
                  <div key={stat.label} style={{ background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:"14px",padding:"20px",backdropFilter:"blur(20px)" }}>
                    <div style={{ fontSize:"24px",marginBottom:"8px" }}>{stat.icon}</div>
                    <div style={{ fontSize:"22px",fontWeight:800,color:"white",marginBottom:"4px" }}>{stat.value}</div>
                    <div style={{ fontSize:"12px",color:"rgba(255,255,255,0.3)",fontWeight:500 }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab==="library" && (
            <div>
              <div style={{ marginBottom:"32px" }}>
                <h1 style={{ fontSize:"32px",fontWeight:900,color:"white",letterSpacing:"-0.5px",marginBottom:"8px" }}>📚 Your Video Library</h1>
                <p style={{ color:"rgba(255,255,255,0.3)",fontSize:"14px" }}>{library.length} videos generated</p>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px" }}>
                {library.map(v=><VideoCard key={v.id} video={v} />)}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
