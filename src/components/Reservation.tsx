import { CalendarDays } from 'lucide-react';

export default function Reservation() {
  return (
    <section id="reservation" className="py-24 bg-navy relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border-[20px] border-white"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full border-[10px] border-gold"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h4 className="text-gold font-semibold uppercase tracking-widest text-sm mb-3">Tu Mesa Te Espera</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Reserva Online</h2>
          <p className="text-white/80 text-lg font-light max-w-2xl mx-auto">
            Reserva tu mesa y disfruta del mejor arroz de Benidorm. Te recomendamos reservar con antelación, especialmente los fines de semana.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-2xl mx-auto text-center">
          <CalendarDays className="w-16 h-16 text-wine mx-auto mb-6" />
          <h3 className="text-2xl font-serif text-navy mb-4">Reserva rápida y segura</h3>
          <p className="text-navy-light/70 mb-8 font-light">
            Gestionamos nuestras reservas a través de Google para ofrecerte la mejor experiencia. Podrás elegir fecha, hora y número de comensales en el siguiente paso.
          </p>
          <a 
            href="https://www.google.com/maps/reserve/v/dine/c/WDGh80vPDrU?source=pa&opi=79508299&hl=es-ES&gei=cDenaf-RNKeikdUP-7iIkQk&sourceurl=https://www.google.com/maps/preview/place?authuser%3D0%26hl%3Des%26gl%3Des%26pb%3D!1m17!1s0xd6204c6af115235:0xd477ed11db089f70!3m12!1m3!1d13884.082085943117!2d-5.8670414!3d43.362375!2m3!1f0!2f0!3f0!3m2!1i1920!2i919!4f13.1!4m2!3d38.539944!4d-0.12326699999999999!12m4!2m3!1i360!2i120!4i8!13m57!2m2!1i203!2i100!3m2!2i4!5b1!6m6!1m2!1i86!2i86!1m2!1i408!2i240!7m33!1m3!1e1!2b0!3e3!1m3!1e2!2b1!3e2!1m3!1e2!2b0!3e3!1m3!1e8!2b0!3e3!1m3!1e10!2b0!3e3!1m3!1e10!2b1!3e2!1m3!1e10!2b0!3e4!1m3!1e9!2b1!3e2!2b1!9b0!15m8!1m7!1m2!1m1!1e2!2m2!1i195!2i195!3i20!14m2!1sLTenaZ7TILqikdUPz4GH4Ac!7e81!15m113!1m31!13m9!2b1!3b1!4b1!6i1!8b1!9b1!14b1!20b1!25b1!18m20!3b1!4b1!5b1!6b1!9b1!13b1!14b1!17b1!20b1!21b1!22b1!27m1!1b0!28b0!30b1!32b1!33m1!1b1!34b1!36e2!10m1!8e3!11m1!3e1!14m1!3b0!17b1!20m2!1e3!1e6!24b1!25b1!26b1!27b1!29b1!30m1!2b1!36b1!37b1!39m3!2m2!2i1!3i1!43b1!52b1!54m1!1b1!55b1!56m1!1b1!61m2!1m1!1e1!65m5!3m4!1m3!1m2!1i224!2i298!72m22!1m8!2b1!5b1!7b1!12m4!1b1!2b1!4m1!1e1!4b1!8m10!1m6!4m1!1e1!4m1!1e3!4m1!1e4!3sother_user_google_review_posts__and__hotel_and_vr_partner_review_posts!6m1!1e1!9b1!89b1!90m2!1m1!1e2!98m3!1b1!2b1!3b1!103b1!113b1!114m3!1b1!2m1!1b1!117b1!122m1!1b1!126b1!127b1!21m28!1m6!1m2!1i0!2i0!2m2!1i530!2i919!1m6!1m2!1i1870!2i0!2m2!1i1920!2i919!1m6!1m2!1i0!2i0!2m2!1i1920!2i20!1m6!1m2!1i0!2i899!2m2!1i1920!2i919!22m1!1e81!29m0!30m6!3b1!6m1!2b1!7m1!2b1!9b1!34m5!7b1!10b1!14b1!15m1!1b0!37i769!39sLa%2BCartuja%26q%3Dla%2Bcartuja%2Bbenidorm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full sm:w-auto bg-wine hover:bg-wine-light text-white font-bold py-4 px-10 rounded-full uppercase tracking-widest transition-colors shadow-lg text-sm"
          >
            Reservar Mesa Ahora
          </a>
        </div>
      </div>
    </section>
  );
}
