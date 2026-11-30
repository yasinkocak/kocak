import Backdrop from "@/components/Backdrop";
import GrainCanvas from "@/components/GrainCanvas";
import HudFooter from "@/components/HudFooter";
import HudHeader from "@/components/HudHeader";
import Stage from "@/components/Stage";

export default function Home() {
  return (
    <>
      <Backdrop />
      <GrainCanvas />
      <div className="screen-vignette" aria-hidden />
      <div className="anamorphic-line" aria-hidden />
      <HudHeader />
      <Stage />
      <HudFooter />
    </>
  );
}
