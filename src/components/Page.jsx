const Page = ({styles, children}) => {
  return (
    <div className={`p-8 md:p-16 ${styles}`}>{children}</div>
  )
}
export default Page