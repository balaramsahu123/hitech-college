import React, { useState, useRef, useEffect } from "react";
import "../css/Approval.css";

// Local fallback SVG icons as data URIs
const getFallbackIcon = (title) => {
  const svgIcons = {
    AICTE: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#ff7a00"/><text x="50" y="65" text-anchor="middle" fill="white" font-size="20" font-weight="bold">A</text></svg>`,
    "SCTE&VT": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#ff7a00"/><text x="50" y="65" text-anchor="middle" fill="white" font-size="20" font-weight="bold">S</text></svg>`,
    BPUT: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#ff7a00"/><text x="50" y="65" text-anchor="middle" fill="white" font-size="20" font-weight="bold">B</text></svg>`,
    "Government of Odisha": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#ff7a00"/><text x="50" y="65" text-anchor="middle" fill="white" font-size="20" font-weight="bold">G</text></svg>`,
    UGC: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#ff7a00"/><text x="50" y="65" text-anchor="middle" fill="white" font-size="20" font-weight="bold">U</text></svg>`
  };
  
  return svgIcons[title] || `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#ff7a00"/><text x="50" y="65" text-anchor="middle" fill="white" font-size="20" font-weight="bold">${title.charAt(0)}</text></svg>`;
};

const approvalsData = [
  {
    title: "AICTE",
    description: "All India Council for Technical Education",
    details: "Type of Institution: Private | Approved for Engineering, Management & Diploma Programs",
    status: "Approved",
    logo: "/images/aicte-logo.png",
    year: "2000",
    pdfLinks: {
      "2022-2023": "/Approvals_pdf/EOA-22-23.pdf",
      "2023-2024": "/Approvals_pdf/EOA-2023-24.pdf",
      "2024-2025": "/Approvals_pdf/EOA-2024-25.pdf",
      "2025-2026": "/Approvals_pdf/EOA-2025-26.pdf"
    }
  },
  {
    title: "SCTE&VT",
    description: "State Council for Technical Education and Vocational Training",
    details: "Bhubaneswar, Odisha | Type of Institution: Private | Approved for Diploma Programs",
    status: "Accredited",
    logo: "/images/sctevt-logo.png",
    year: "2000",
    pdfLinks: {
      "2022-2023": "/Approvals_pdf/sctevt-2022-23.pdf",
      "2023-2024": "/Approvals_pdf/sctevt-2023-24.pdf",
      "2024-2025": "/Approvals_pdf/sctevt-2024-25.pdf",
      "2025-2026": "/Approvals_pdf/sctevt-2025-26.pdf"
    }
  },
  {
    title: "BPUT",
    description: "Biju Patnaik University of Technology",
    details: "Rourkela, Odisha | Type of Institution: Private | Affiliated for B.Tech & M.Tech Programs",
    status: "Affiliated",
    logo: "/images/bput-logo.png",
    year: "2002",
    pdfLinks: {
      "2022-2023": "/Approvals_pdf/bput-2022-23.pdf",
      "2023-2024": "/Approvals_pdf/bput-2023-24.pdf",
      "2024-2025": "/Approvals_pdf/bput-2024-25.pdf",
      "2025-2026": "/Approvals_pdf/bput-2025-26.pdf"
    }
  },
  {
    title: "Government of Odisha",
    description: "Department of Higher Education",
    details: "Recognized by Government of Odisha | Type of Institution: Private",
    status: "Recognized",
    logo: "/images/odisha-gov-logo.png",
    year: "2000",
    pdfLinks: {
      "2022-2023": "/Approvals_pdf/odisha-gov-2022-23.pdf",
      "2023-2024": "/Approvals_pdf/odisha-gov-2023-24.pdf",
      "2024-2025": "/Approvals_pdf/odisha-gov-2024-25.pdf",
      "2025-2026": "/Approvals_pdf/odisha-gov-2025-26.pdf"
    }
  },
  {
    title: "UGC",
    description: "University Grants Commission",
    details: "Affiliated programs approved by university | 2(f) & 12(B) Status",
    status: "Approved",
    logo: "/images/ugc-logo.png",
    year: "2005",
    pdfLinks: {
      "2022-2023": "/Approvals_pdf/ugc-2022-23.pdf",
      "2023-2024": "/Approvals_pdf/ugc-2023-24.pdf",
      "2024-2025": "/Approvals_pdf/ugc-2024-25.pdf",
      "2025-2026": "/Approvals_pdf/ugc-2025-26.pdf"
    }
  }
];

// Component for logo with fallback
const LogoWithFallback = ({ src, alt, title }) => {
  const [imgError, setImgError] = useState(false);
  const [svgDataUrl, setSvgDataUrl] = useState(null);

  useEffect(() => {
    if (imgError) {
      const svgString = getFallbackIcon(title);
      const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
      setSvgDataUrl(dataUrl);
    }
  }, [imgError, title]);

  if (imgError && svgDataUrl) {
    return <img src={svgDataUrl} alt={alt} className="approval-logo" />;
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className="approval-logo"
      onError={() => setImgError(true)}
    />
  );
};

function Approvals() {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [downloadingYear, setDownloadingYear] = useState(null);
  const dropdownRefs = useRef({});

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const handleDownload = async (pdfUrl, year, title, id) => {
    setDownloadingYear(year);
    
    try {
      const response = await fetch(pdfUrl);
      
      if (!response.ok) {
        throw new Error('PDF not found');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.replace(/\s+/g, '_')}_${year}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert(`Failed to download ${title} approval letter for ${year}. Please try again later.`);
    } finally {
      setDownloadingYear(null);
      setOpenDropdownId(null);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openDropdownId !== null) {
        let isOutside = true;
        for (let key in dropdownRefs.current) {
          if (dropdownRefs.current[key] && dropdownRefs.current[key].contains(event.target)) {
            isOutside = false;
            break;
          }
        }
        if (isOutside) {
          setOpenDropdownId(null);
        }
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openDropdownId]);

  return (
    <div className="approvals-section">
      <div className="approvals-header">
        <h1>Approvals & Accreditations</h1>
        <p>Our quality credentials and regulatory approvals</p>
        <div className="underline"></div>
      </div>

      <div className="approvals-container">
        {approvalsData.map((item, index) => (
          <div className="approval-card" key={index}>
            <div className="approval-logo-wrapper">
              <LogoWithFallback 
                src={item.logo} 
                alt={`${item.title} Logo`} 
                title={item.title}
              />
            </div>
            <h3>{item.title}</h3>
            <p className="approval-description">{item.description}</p>
            <p className="approval-details">{item.details}</p>
            <div className="approval-meta">
              <span className="approval-year">Since {item.year}</span>
              <span className={`approval-status ${item.status.toLowerCase()}`}>{item.status}</span>
            </div>
            
            <div 
              className="apr-dropdown-container" 
              ref={el => dropdownRefs.current[index] = el}
            >
              <button 
                className="apr-download-btn"
                onClick={() => toggleDropdown(index)}
              >
                <span className="apr-btn-icon">📄</span>
                Download Approval Letter
                <span className={`apr-dropdown-arrow ${openDropdownId === index ? 'apr-open' : ''}`}>▼</span>
              </button>
              
              {openDropdownId === index && (
                <div className="apr-dropdown-menu">
                  <div className="apr-dropdown-header">
                    <span>Select Year</span>
                  </div>
                  {Object.entries(item.pdfLinks).map(([year, pdfUrl]) => (
                    <button
                      key={year}
                      className={`apr-dropdown-item ${downloadingYear === year ? 'apr-loading' : ''}`}
                      onClick={() => handleDownload(pdfUrl, year, item.title, index)}
                      disabled={downloadingYear === year}
                    >
                      <span className="apr-year-icon">📅</span>
                      <span className="apr-year-text">{year}</span>
                      {downloadingYear === year ? (
                        <span className="apr-loading-spinner"></span>
                      ) : (
                        <span className="apr-download-icon">⬇️</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="approvals-footer">
        <div className="footer-note">
          <p>✅ All approvals and accreditations are valid as per regulatory norms</p>
          <p>🏛️ HIIT, Jeypore is committed to maintaining highest educational standards</p>
        </div>
      </div>
    </div>
  );
}

export default Approvals;