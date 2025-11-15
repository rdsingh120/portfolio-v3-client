import DownloadCV from "../../DownloadCV";
import HeroLinks from "../../HeroLinks";
import Avatar from "../../navbar/Avatar";
import Para from "../../Para";
import Title from "../../Title";

const Hero = () => {
  return (
    <div className="flex justify-evenly items-start gap-10">
      <div className="max-w-[600px]">
        <Title title={"Hi, I'm Ripudaman 👋"} styles={"text-2xl md:text-3xl lg:text-4xl font-bold"} />
        <div className="mt-5">
          <Para
            text={
              "I'm a Software Engineering student at Centennial College with experience in building full-stack applications. I love creating things, exploring new technologies, and solving real problems through code. I'm looking forward to working with you."
            }
          />
        </div>
        <DownloadCV />
        <HeroLinks />
      </div>
      <Avatar size="hero" styles={"hidden md:flex"} />
    </div>
  );
}
export default Hero