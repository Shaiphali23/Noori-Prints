import './globals.css';

export const metadata = {
  title: 'Noori Prints (Aala Creation) - Premium Banarasi Silk Sarees | Demo',
  description: 'Premium Banarasi Silk Sarees – Wholesale & Retail. Trusted name with elegant collections for weddings, festivals & special occasions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>
        <div className="pt-10">
          {children}
        </div>
      </body>
    </html>
  );
}