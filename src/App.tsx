import Header from '@/components/Header.tsx';
import { ModeToggle } from '@/components/mode-toggle.tsx';
import ComboboxMultipleExpandableDemo from '@/components/shadcn-studio/combobox/combobox-11.tsx';
import DataTableWithPaginationDemo from '@/components/shadcn-studio/data-table/data-table-11.tsx';
import DialogSlideToTopDemo from '@/components/shadcn-studio/dialog/dialog-24.tsx';
import { ThemeProvider } from '@/components/theme-provider.tsx';
import { Button } from '@/components/ui/button.tsx';
import Layout from '@/layout.tsx';

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Layout>
        <div className="flex min-h-svh flex-col items-center justify-center w-full">
          <Button>Click me</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="link">Secondary</Button>
          <ComboboxMultipleExpandableDemo />
          <DataTableWithPaginationDemo />
          <DialogSlideToTopDemo />
          <ModeToggle />
        </div>
      </Layout>
    </ThemeProvider>
  );
}

export default App;
