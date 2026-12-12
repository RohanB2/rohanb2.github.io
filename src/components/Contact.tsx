export default function Contact() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 12rem)' }}>
      <div style={{ marginTop: 'auto', marginBottom: 'auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', fontWeight: 700 }}>Contact</h2>
      
      <div className="content-item content-details">

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
            <span className="content-meta" style={{ width: '80px', margin: 0 }}>Résumé</span>
            <a href="/assets/resume.pdf" target="_blank" rel="noreferrer" style={{ fontWeight: 500, textDecoration: 'underline', textDecorationColor: 'transparent', transition: 'text-decoration-color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.textDecorationColor = 'currentColor'} onMouseOut={(e) => e.currentTarget.style.textDecorationColor = 'transparent'}>View PDF ↗</a>
          </div>

          {/* <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
            <span className="content-meta" style={{ width: '80px', margin: 0 }}>Email</span>
            <a href="mailto:yja2mr@virginia.edu" style={{ fontWeight: 500, textDecoration: 'underline', textDecorationColor: 'transparent', transition: 'text-decoration-color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.textDecorationColor = 'currentColor'} onMouseOut={(e) => e.currentTarget.style.textDecorationColor = 'transparent'}>yja2mr@virginia.edu</a>
          </div> */}
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
            <span className="content-meta" style={{ width: '80px', margin: 0 }}>Social</span>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://github.com/RohanB2" style={{ fontWeight: 500, textDecoration: 'underline', textDecorationColor: 'transparent', transition: 'text-decoration-color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.textDecorationColor = 'currentColor'} onMouseOut={(e) => e.currentTarget.style.textDecorationColor = 'transparent'}>GitHub</a>
              <a href="https://www.linkedin.com/in/rohan-batra-87a20022a/" style={{ fontWeight: 500, textDecoration: 'underline', textDecorationColor: 'transparent', transition: 'text-decoration-color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.textDecorationColor = 'currentColor'} onMouseOut={(e) => e.currentTarget.style.textDecorationColor = 'transparent'}>LinkedIn</a>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
            <span className="content-meta" style={{ width: '80px', margin: 0 }}>Location</span>
            <span style={{ fontWeight: 500 }}>Charlottesville, VA</span>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}
