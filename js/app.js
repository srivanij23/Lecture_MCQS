const SUPABASE_URL = "https://hokylzsapawjboovmfmx.supabase.co";
const SUPABASE_KEY = "sb_publishable_dxb4qGGKVTipdsLToFkeSg_Ck-MfLKss";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
function el(id) {   return document.getElementById(id); }
const bank=[["Which approach most directly strengthens retrieval from memory?",
             ["Passive reading","Active recall","Highlighting","Rewatching"],1,"Active recall requires retrieving information without looking at the answer."],
            ["What is the primary purpose of a timed mock test?",
                                                                                                                                                                
             ["More notes","Simulate exam conditions and improve pacing","Replace revision","Make questions easier"],1,"Timed practice develops pacing and comfort with exam pressure."],
            ["Which method schedules reviews over increasing intervals?",["Cramming","Spaced repetition","Copying","Passive listening"],1,"Spaced repetition improves long-term retention."],
            ["Why should answers remain hidden until submission?",
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    ["Reduce questions","Preserve realistic test conditions","Simplify design","Avoid explanations"],1,"Hiding answers prevents feedback from influencing later responses."],["What is the best response to an incorrect MCQ?",["Ignore it","Understand the misconception and review it","Memorize the option","Skip the topic"],1,"Understanding the error turns it into a targeted learning opportunity."],["Which metric helps identify a weak topic?",["Screen size","Repeated low accuracy in that topic","Number of tabs","URL length"],1,"Repeated low accuracy signals a revision need."],["What should a student do after a mock test?",["Only see percentage","Review incorrect and unanswered questions","Delete it","Avoid weak areas"],1,"Post-test review reveals knowledge gaps."],["What does an unanswered question mean?",["Correct","No option selected","Bonus","Automatic correct"],1,"No option was selected before submission or timeout."],["Which result gives more insight than score alone?",["Correct/wrong/unanswered and topic performance","Test title","Time limit","Lecture count"],0,"A complete breakdown explains how the score was achieved."],["What is a benefit of keeping test history?",["Hide mistakes","Measure progress over time","Prevent tests","Remove revision"],1,"History lets you compare attempts and measure improvement."]];let user,qs=[],ans=[],i=0,left=600,timerId,lectures=JSON.parse(localStorage.getItem("pp_lect")||"[]");
function view(x){el("login").classList.toggle("hide",x);
                 el("signup").classList.toggle("hide",!x);
                 el("msg").textContent=""}
function signupView(){view(false)}
function loginView(){view(true)}
function msg(t,e=false){el("msg").textContent=t;el("msg").style.color=e?"#c73535":"#12804a"}
async function signup(){let n=el("sn").value.trim(),e=el("se").value.trim(),p=el("sp").value,c=el("sc").value;
                        if(!n||!e||!p||!c)return msg("Complete all fields.",true);
                        if(p.length<8)return msg("Password must be at least 8 characters.",true);
                        if(p!==c)return msg("Passwords do not match.",true);msg("Creating account...");
                        let {data,error}=await supabaseClient.auth.signUp({email:e,password:p,options:{data:{full_name:n},emailRedirectTo:location.href}});
                        if(error)return msg(error.message,true);
                        if(data.session){await profile(data.user);
                                         show(data.user)}else msg("Account created. Check your email, confirm it, then return and log in.")}
async function login(){let e=el("le").value.trim(),p=el("lp").value;
                       if(!e||!p)return msg("Enter email and password.",true);msg("Signing in...");
                       let {data,error}=await supabaseClient.auth.signInWithPassword({email:e,password:p});
                       if(error)return msg(error.message,true);await profile(data.user);show(data.user)}
async function profile(u){let {data}=await supabaseClient.from("profiles").select("id,full_name,email").eq("id",u.id).maybeSingle();if(!data)await supabaseClient.from("profiles").insert({id:u.id,full_name:u.user_metadata?.full_name||u.email.split("@")[0],email:u.email})}
async function show(u){user=u;let {data:p}=await supabaseClient.from("profiles").select("full_name").eq("id",u.id).maybeSingle();el("uname").textContent=p?.full_name||u.email;el("auth").classList.add("hide");el("app").classList.remove("hide");await dash()}
async function logout(){await supabaseClient.auth.signOut();location.reload()}
async function history(){let {data}=await supabaseClient.from("test_attempts").select("*").eq("user_id",user.id).order("created_at",{ascending:false});return data||[]}
async function dash(){let h=await history(),n=h.length,a=n?Math.round(h.reduce((s,x)=>s+x.score,0)/n):0,b=n?Math.max(...h.map(x=>x.score)):0,q=h.reduce((s,x)=>s+x.correct+x.wrong,0);el("taken").textContent=n;el("avg").textContent=a+"%";el("best").textContent=b+"%";el("answered").textContent=q;el("heroScore").textContent=n?b+"%":"—";el("heroText").textContent=n?"Best performance":"No tests completed yet";el("history").innerHTML=n?h.map(x=>`<p><b>${new Date(x.created_at).toLocaleString()}</b> — ${x.score}% · Correct ${x.correct}/${x.total_questions} · Wrong ${x.wrong} · Unanswered ${x.unanswered}</p>`).join(""):"Complete your first mock test to see progress here."}
function addLectures(){let x=el("links").value.trim();if(!x)return;x.split(/\n+/).filter(Boolean).forEach(u=>lectures.push({url:u,date:new Date().toLocaleDateString()}));localStorage.setItem("pp_lect",JSON.stringify(lectures));el("links").value="";renderLectures()}function renderLectures(){el("lectureList").innerHTML=lectures.map(x=>`<div class="lecture">▶ &nbsp; <b>YouTube Lecture</b><div>${x.url}</div><small>${x.date}</small></div>`).join("")}
function start(){let n=+el('count').value;qs=Array.from({length:n},(_,x)=>bank[x%bank.length]);ans=Array(n).fill(null);i=0;left=+el('mins').value*60;el("test").classList.remove("hide");render();clearInterval(timerId);timerId=setInterval(()=>{left--;clock();if(left<=0)submitTest(true)},1000);clock()}function clock(){let m=Math.floor(left/60),s=left%60;el("timer").textContent=`${m}:${String(s).padStart(2,"0")}`}function render(){let q=qs[i];el("bar").style.width=((i+1)/qs.length*100)+"%";el("num").textContent=`Question ${i+1} / ${qs.length}`;el("q").innerHTML=`<p>Question ${i+1}</p><h3>${q[0]}</h3>`+q[1].map((o,k)=>`<label class="option"><input type="radio" name="a" ${ans[i]===k?"checked":""} onchange="pick(${k})"> ${String.fromCharCode(65+k)}. ${o}</label>`).join("");el("nav").innerHTML=qs.map((_,x)=>`<button class="${ans[x]!==null?"on":""}" onclick="go(${x})">${x+1}</button>`).join("")}function pick(k){ans[i]=k;render()}function prev(){if(i)i--;render()}function next(){if(i<qs.length-1)i++;render()}function go(x){i=x;render()}
async function submitTest(force=false){if(!force&&!confirm("Submit this test? You cannot change answers afterward."))return;clearInterval(timerId);let c=0,w=0,u=0;ans.forEach((a,x)=>a===null?u++:a===qs[x][2]?c++:w++);let score=Math.round(c/qs.length*100);let {error}=await supabaseClient.from("test_attempts").insert({user_id:user.id,test_title:"Practice Assessment",total_questions:qs.length,correct:c,wrong:w,unanswered:u,score});if(error)return alert(error.message);el("test").classList.add("hide");el("result").classList.remove("hide");el("rs").textContent=score+"%";el("rc").textContent=c;el("rw").textContent=w;el("ru").textContent=u;el("review").innerHTML=qs.map((q,x)=>`<div class="review"><h3>${x+1}. ${q[0]}</h3><p class="${ans[x]===q[2]?"good":"bad"}">${ans[x]===q[2]?"✓ Correct":ans[x]===null?"— Unanswered":"✕ Incorrect"}</p><p><b>Your answer:</b> ${ans[x]===null?"Not answered":String.fromCharCode(65+ans[x])+". "+q[1][ans[x]]}</p><p><b>Correct answer:</b> ${String.fromCharCode(65+q[2])+". "+q[1][q[2]]}</p><p><b>Explanation:</b> ${q[3]}</p></div>`).join("");await dash()}function closeResult(){el("result").classList.add("hide");dash()}
document.getElementById("showLogin").addEventListener("click", function(e) {
    e.preventDefault();
    view(true);
});

document.getElementById("showSignup").addEventListener("click", function(e) {
    e.preventDefault();
    view(false);
});
(async()=>{renderLectures();
           let {data}=await supabaseClient.auth.getSession();if(data.session){await profile(data.session.user);show(data.session.user)}else view(true)})();
// Make functions available to HTML onclick handlers
window.view = view;
window.signupView = signupView;
window.loginView = loginView;
window.signup = signup;
window.login = login;
window.logout = logout;
window.addLectures = addLectures;
window.start = start;
window.pick = pick;
window.prev = prev;
window.next = next;
window.go = go;
window.submitTest = submitTest;
window.closeResult = closeResult;





