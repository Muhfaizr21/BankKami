import React from 'react';
import MindMarketButton from './MindMarketButton';

const MindMarketFooter = ({ onOpenQuickDeposit }) => {
  return (
    <footer id="hubungi-kami" className="c-footer">
      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <div className="grid gap-x-gutter gap-y-fluid-2xl md:grid-cols-14">
              {/* Left Paragraph + CTA Button */}
              <div className="col-span-full md:col-span-6 xl:col-span-4">
                <p className="max-md:heading-xs md:body-lg max-w-[450px] font-medium text-charcoal">
                  Ingin menerapkan sistem Bankami di kelurahan Anda? Kami membuka uji coba alur setoran dan verifikasi timbangan untuk pengurus dan koordinator wilayah.
                </p>
                <div className="mt-fluid-sm">
                  <MindMarketButton
                    onClick={onOpenQuickDeposit}
                    variant="button-yellow button-secondary"
                  >
                    Catat Setoran Uji
                  </MindMarketButton>
                </div>
              </div>

              {/* Right Two-Column Navigation */}
              <div className="col-span-full md:col-span-5 md:col-start-9 xl:col-span-4 xl:col-start-10">
                <nav className="grid grid-cols-2 gap-x-gutter gap-y-2.5" aria-label="Navigasi Footer">
                  <ul className="flex flex-col gap-y-1.5 list-none p-0 m-0">
                    <li>
                      <a href="#beranda" className="hover:underline text-charcoal">
                        Beranda
                      </a>
                    </li>
                    <li>
                      <a href="#alur-sungai" className="hover:underline text-charcoal">
                        Alur Kerja Pos
                      </a>
                    </li>
                    <li>
                      <a href="#simulasi-pilot" className="hover:underline text-charcoal">
                        Meja Verifikasi
                      </a>
                    </li>
                    <li>
                      <a href="#integritas-data" className="hover:underline text-charcoal">
                        Buku Besar Digital
                      </a>
                    </li>
                  </ul>
                  <ul className="flex flex-col gap-y-1.5 list-none p-0 m-0">
                    <li>
                      <a href="#peran-akses" className="hover:underline text-charcoal">
                        Pembagian Peran
                      </a>
                    </li>
                    <li>
                      <a href="#metrik-pilot" className="hover:underline text-charcoal">
                        Standar Layanan
                      </a>
                    </li>
                    <li>
                      <a href="#lingkup-pilot" className="hover:underline text-charcoal">
                        Panduan Lapangan
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="cursor-pointer text-left hover:underline text-charcoal p-0 bg-transparent border-none"
                        onClick={onOpenQuickDeposit}
                      >
                        Formulir Setoran
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-12">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <div className="grid gap-x-gutter gap-y-fluid-xl pt-8 max-lg:border-t max-lg:border-charcoal/20 lg:grid-cols-14">
              {/* Giant Underline Wave Heading */}
              <div className="col-span-full block lg:col-span-7">
                <h2
                  className="heading-2xl underline-wave -wave-large -ml-[0.07em] text-charcoal"
                  data-scroll
                  data-scroll-repeat
                >
                  Mari <br />
                  <u>Terhubung</u>
                </h2>
              </div>

              {/* Pos Timbang & Contact Details */}
              <div className="col-span-full max-lg:row-start-1 lg:col-span-4 lg:col-start-10">
                <div className="c-footer_contact">
                  <p>
                    <strong>Pos Timbang Pilot Kelurahan</strong>
                    <br />
                    Balai Warga RW 04, Kelurahan Percontohan
                    <br />
                    Sabtu: 08.00 - 11.30 WIB
                    <br />
                    Minggu: 15.00 - 17.30 WIB
                  </p>
                  <p>
                    <strong>Pusat Bantuan &amp; Audit Pilot</strong>
                    <br />
                    Sekretariat Bank Sampah Kelurahan
                    <br />
                    Senin - Jumat 09.00 - 16.00 WIB
                  </p>
                  <p>
                    <a href="mailto:pilot@bankami.id" className="hover:underline">
                      <strong>pilot@bankami.id</strong>
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Copyright & Badges Bar */}
            <div className="mt-fluid-xl grid grid-cols-14 lg:gap-gutter pt-6 border-t border-charcoal/20">
              <div className="col-span-full max-lg:mb-fluid-sm max-lg:border-b max-lg:border-charcoal/20 max-lg:pb-fluid-sm lg:col-span-7">
                <span className="body-sm text-charcoal/80">
                  Hak Cipta &copy; 2026 Bankami. Sistem Pencatatan &amp; Verifikasi Bank Sampah Digital Kelurahan.
                </span>
              </div>
              <div className="col-span-7 lg:col-span-4 lg:col-start-10">
                <span className="body-sm font-medium text-charcoal">
                  Arsitektur Resmi: Go REST + PostgreSQL ACID + PyTorch CNN
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MindMarketFooter;

