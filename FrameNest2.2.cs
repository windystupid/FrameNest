using System;
using System.IO;
using System.Reflection;
using System.Diagnostics;
using System.Windows.Forms;
using System.Linq;
[assembly:AssemblyTitle("FrameNest")]
[assembly:AssemblyDescription("帧巢 · 二维动画工作台")]
[assembly:AssemblyProduct("FrameNest")]
[assembly:AssemblyVersion("2.2.0.0")]
class FrameNest {
 [STAThread]
 static int Main(string[] args) {
  try {
   bool verify=args.Length==1 && args[0]=="--verify";
   var dir=verify ? Path.Combine(Environment.CurrentDirectory,"buildtmp","v22-extract") : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"FrameNest","2.2");
   Directory.CreateDirectory(dir);
   var target=Path.Combine(dir,"FrameNest2.2.html");
   using (var s=Assembly.GetExecutingAssembly().GetManifestResourceStream("studio")) {
    if(s==null || s.Length<1000000)return 2;
    using(var tmp=new MemoryStream()){
     s.CopyTo(tmp);var bytes=tmp.ToArray();
     if(!File.Exists(target) || !File.ReadAllBytes(target).SequenceEqual(bytes)){
      var file=Path.Combine(dir,Guid.NewGuid().ToString()+".tmp");
      File.WriteAllBytes(file,bytes);
      if(File.Exists(target)) File.Replace(file,target,null); else File.Move(file,target);
     }
    }
   }
   string browser=null;
   foreach(string rel in new[]{@"Microsoft\Edge\Application\msedge.exe",@"Google\Chrome\Application\chrome.exe"}){
    foreach(var special in new[]{Environment.SpecialFolder.ProgramFilesX86,Environment.SpecialFolder.ProgramFiles,Environment.SpecialFolder.LocalApplicationData}){
     var f=Path.Combine(Environment.GetFolderPath(special),rel);
     if(File.Exists(f)){browser=f;break;}
    }
    if(browser!=null)break;
   }
   if(verify)return browser==null?3:0;
   if(browser!=null){
    var profile=Path.Combine(dir,"BrowserProfile");
    Directory.CreateDirectory(profile);
    // The launch flags apply to the isolated preview browser only.
    string flags="--no-first-run --no-default-browser-check --disable-background-mode --disable-extensions --disable-gpu --disable-accelerated-2d-canvas";
    string argsForApp="--user-data-dir=\""+profile+"\" "+flags+" --app=\""+new Uri(target).AbsoluteUri+"#compat\" --window-size=1440,920";
    var psi=new ProcessStartInfo(browser,argsForApp);
    psi.UseShellExecute=false;
    Process.Start(psi);
   }else Process.Start(new ProcessStartInfo(target){UseShellExecute=true});
   return 0;
  } catch(Exception e) {
   if(args.Length==0)MessageBox.Show("启动失败，请用 Edge 直接打开 FrameNest2.2.html。\n"+e.Message,"FrameNest");
   return 1;
  }
 }
}



