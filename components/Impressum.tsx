import React from 'react';
import Seo from './Seo';

const Impressum: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-slate-800">
      <Seo
        title="Impressum | ElektrikerStellenangebote.de"
        description="Impressum und rechtliche Angaben von ElektrikerStellenangebote.de."
        path="/impressum"
      />
      <h1 className="text-3xl font-bold mb-8 border-b pb-4">Impressum</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold mb-2">Angaben gemäß § 5 DDG</h2>
          <p>
            track by track GmbH<br />
            Schliemannstr. 23<br />
            10437 Berlin<br />
            Deutschland
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Kontakt</h2>
          <p>
            Telefon: 030403665430<br />
            Telefax: 030403665450<br />
            E-Mail: info@famefact.com<br />
            DUNS-Nummer: 34-024-8055
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Vertreten durch</h2>
          <p>
            Tobias Sander
          </p>
        </section>

        <section>
            <h2 className="text-xl font-semibold mb-2">Registereintrag</h2>
            <p>
                Eintragung im Handelsregister.<br/>
                Registergericht: Amtsgericht Berlin-Charlottenburg<br/>
                Registernummer: HRB 129805 B
            </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
            DE814954842
          </p>
        </section>

        <section>
            <h2 className="text-xl font-semibold mb-2">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <p>
                Tobias Sander<br/>
                Schliemannstr. 23<br/>
                10437 Berlin
            </p>
        </section>

        <section className="mt-8 pt-8 border-t">
          <h2 className="text-xl font-semibold mb-2">Haftungsausschluss (Disclaimer)</h2>
          
          <h3 className="font-bold mt-4">Haftung für Inhalte</h3>
          <p className="text-sm text-slate-600 mb-2">
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>

          <h3 className="font-bold mt-4">Haftung für Links</h3>
          <p className="text-sm text-slate-600 mb-2">
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
          </p>

          <h3 className="font-bold mt-4">Urheberrecht</h3>
          <p className="text-sm text-slate-600">
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Impressum;