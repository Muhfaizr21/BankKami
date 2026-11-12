import React, { useState } from 'react';
import MindMarketButton from './MindMarketButton';
import RiveCanvas from './RiveCanvas';

const MindMarketDeluxeCallout = ({ onOpenQuickDeposit, motionPaused = false }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className={`c-deluxe-callout group relative block rounded-b-lg bg-green py-fluid-4xl ${
        isActive ? 'is-active' : ''
      }`}
      style={{ overflow: 'clip' }}
    >
      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <h2 className="heading-2xl text-center">
              Siap mencoba
              <br />
              alur pos RW?
            </h2>

            <div className="mt-fluid-2xl flex flex-col items-center gap-6">
              <p className="heading-xs max-w-100 text-center text-balance md:max-w-140">
                Jalankan simulasi langsung dari sudut pandang warga yang menyetor pilahan, pengurus yang menimbang di pos, hingga pengelola yang memeriksa revisi saldo.
              </p>

              <div>
                <MindMarketButton
                  onClick={onOpenQuickDeposit}
                  variant="button-green button-secondary"
                  dataDeluxeCalloutAction={true}
                  onMouseEnter={() => setIsActive(true)}
                  onMouseLeave={() => setIsActive(false)}
                  onFocus={() => setIsActive(true)}
                  onBlur={() => setIsActive(false)}
                >
                  Buka Simulasi Pos
                </MindMarketButton>
              </div>
            </div>

            <div className="body-md mt-60 grid gap-gutter max-md:hidden md:grid-cols-3">
              <div className="text-center font-medium">Perkiraan awal kamera yang selalu ditimbang ulang</div>
              <div className="text-center font-medium">Catatan transaksi permanen tanpa tombol hapus</div>
              <div className="text-center font-medium">Persetujuan dua akun berbeda untuk setiap revisi</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Pop-up Girl character that peeks up on hover */}
      <div className="pointer-events-none absolute top-[-100vh] bottom-0 left-0 w-[56%] max-md:hidden" aria-hidden="true">
        <div className="sticky top-0 flex h-screen w-full items-end">
          <div className="aspect-[1979/1570] translate-y-[100%] transform transition-transform duration-[300ms] ease-[var(--ease-smooth)] group-[.is-active]:translate-y-[12%] md:w-[56vw]">
            <RiveCanvas
              src="/rive/pop_up_girl.riv"
              reveal={false}
              wrapperClassName="h-full w-full"
              motionPaused={motionPaused}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MindMarketDeluxeCallout;
