import { useGlobalContext } from "../context/context";

const DownloadCV = () => {
  const { isDarkTheme } = useGlobalContext();

  return (
    <button
      className={`mt-5 px-4 py-2 rounded-lg text-sm md:text-base font-medium ${
        isDarkTheme ? "bg-[#3f3f46] text-gray-200 hover:bg-[#767681]" : "bg-[#3cc4b5] text-white hover:bg-[#1c877a] duration-300"
      } duration-300`}
    >
      Download CV
    </button>
  );
};
export default DownloadCV;
