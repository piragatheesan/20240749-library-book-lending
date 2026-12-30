interface PageTitleProps {
  text: string
}

function PageTitle({ text }: PageTitleProps) {
  return <h1>{text}</h1>
}

export default PageTitle