import { BackButton } from './BackButton';

interface PageHeaderProps {
  title: string;
  showBack?: boolean;
  backTo?: string;
  rightContent?: React.ReactNode;
}

export function PageHeader({ title, showBack = true, backTo, rightContent }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
       <div className="flex items-center gap-4">
  {showBack && <BackButton to={backTo} />}
  
  <img src="/logo.png" alt="logo" className="w-10 h-10" />

  <h1 className="text-xl font-display font-semibold text-foreground"></h1>
        </div>
        {rightContent && <div>{rightContent}</div>}
      </div>
    </header>
  );
}
