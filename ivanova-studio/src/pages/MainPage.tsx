import mainPagesStyle from "./pages.module.css";

interface MainPageProps {
  children: React.ReactNode;
  title?: string;
}

const MainPage = ({ children, title }: MainPageProps) => {
  return (
    <div>
      <div className={mainPagesStyle.wholePageWrapper}>
        {title ? <h1 className={mainPagesStyle.hOneStyle}>{title}</h1> : null}
        <div>{children}</div>
      </div>
    </div>
  );
};

export default MainPage;
