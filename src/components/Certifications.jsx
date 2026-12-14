import { useState } from "react";
import { Award, ChevronDown, ChevronUp, X } from "lucide-react";
import { FEATURED_CERTIFICATES, ADDITIONAL_CERTIFICATES } from "../data/portfolioData";

function CertificateRow({ cert, onView }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 border-b border-neutral-200 dark:border-neutral-800 last:border-b-0">
            <div>
                <h3 className="text-sm sm:text-base font-medium text-neutral-950 dark:text-white">
                    {cert.title}
                </h3>
                <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    {cert.issuer} • Completed {cert.date}
                </p>
            </div>
            <button
                onClick={() => onView(cert)}
                className="self-start sm:self-center shrink-0 px-3 py-1.5 text-xs font-mono rounded border border-neutral-300 dark:border-neutral-700 hover:border-emerald-600 hover:text-emerald-600 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors"
            >
                View Certificate
            </button>
        </div>
    );
}

export default function Certifications() {
    const [showAll, setShowAll] = useState(false);
    const [selectedCert, setSelectedCert] = useState(null);
    const [imgFailed, setImgFailed] = useState(false);

    const openCertModal = (cert) => {
        setImgFailed(false);
        setSelectedCert(cert);
    };

    return (
        <section
            id="certifications"
            className="py-20 border-b border-neutral-200 dark:border-neutral-800"
        >
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
                03 / Credentials
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                Prioritized Certifications
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-8">
                Highlighting core software development credentials first, with additional certifications tucked cleanly below.
            </p>

            {/* Top Developer Certifications */}
            <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 px-5">
                {FEATURED_CERTIFICATES.map((cert) => (
                    <CertificateRow key={cert.id} cert={cert} onView={openCertModal} />
                ))}
            </div>

            {/* Expandable Drawer for Additional Certifications */}
            <div className="mt-4">
                <button
                    onClick={() => setShowAll((prev) => !prev)}
                    className="w-full flex items-center justify-between px-5 py-3 text-xs font-mono rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
                >
          <span>
            {showAll
                ? "Hide Additional Certifications"
                : `Show ${ADDITIONAL_CERTIFICATES.length} Additional Certifications (Data Structures, Blockchain & M365)`}
          </span>
                    {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {showAll && (
                    <div className="mt-2 rounded-lg border border-neutral-200 dark:border-neutral-800 px-5">
                        {ADDITIONAL_CERTIFICATES.map((cert) => (
                            <CertificateRow key={cert.id} cert={cert} onView={openCertModal} />
                        ))}
                    </div>
                )}
            </div>

            {/* Certificate Proof Viewer Modal */}
            {selectedCert && (
                <div
                    onClick={() => setSelectedCert(null)}
                    className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-xl rounded-lg bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 p-6 shadow-2xl"
                    >
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                                <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400 uppercase">
                                    {selectedCert.issuer} • {selectedCert.date}
                                </p>
                                <h3 className="text-lg font-bold mt-1">{selectedCert.title}</h3>
                            </div>
                            <button
                                onClick={() => setSelectedCert(null)}
                                aria-label="Close certificate viewer"
                                className="p-1.5 rounded border border-neutral-300 dark:border-neutral-700 hover:border-emerald-600 dark:hover:border-emerald-400"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {!imgFailed ? (
                            <img
                                src={selectedCert.imagePath}
                                alt={selectedCert.title}
                                onError={() => setImgFailed(true)}
                                className="w-full max-h-80 object-contain rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
                            />
                        ) : (
                            <div className="rounded border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 p-6 text-center">
                                <Award className="w-8 h-8 mx-auto mb-3 text-emerald-600 dark:text-emerald-400" />
                                <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                                    Certificate of Completion
                                </p>
                                <p className="text-base font-bold mt-2">{selectedCert.title}</p>
                                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                                    Awarded to John Bernard S. Cabras • {selectedCert.date}
                                </p>
                                <p className="font-mono text-[10px] text-neutral-400 break-all mt-4">
                                    ID: {selectedCert.credentialId}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}
