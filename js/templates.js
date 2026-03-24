export const templates = {
    modern: (data) => `
        <div style="font-family: 'Inter', sans-serif; color: #333; line-height: 1.6;">
            <header style="border-bottom: 2px solid #6366f1; padding-bottom: 1rem; margin-bottom: 1.5rem; text-align: center;">
                <h1 style="color: #1e293b; margin: 0; font-size: 2.5rem; text-transform: uppercase; letter-spacing: 1px;">${data.name || 'Your Name'}</h1>
                <p style="color: #64748b; margin: 0.5rem 0; font-size: 1rem;">
                    ${data.email ? data.email + ' | ' : ''} 
                    ${data.phone ? data.phone + ' | ' : ''} 
                    ${data.location || ''}
                </p>
                <p style="color: #6366f1; margin: 0; font-size: 0.9rem;">
                    ${data.linkedin ? data.linkedin + ' | ' : ''} 
                    ${data.portfolio || ''}
                </p>
            </header>
            
            ${data.summary ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="color: #1e293b; font-size: 1.25rem; margin-bottom: 0.5rem; text-transform: uppercase;">Professional Summary</h2>
                <p style="margin: 0; font-size: 0.95rem;">${data.summary}</p>
            </section>` : ''}
            
            ${data.experience ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="color: #1e293b; font-size: 1.25rem; margin-bottom: 0.5rem; text-transform: uppercase;">Work Experience</h2>
                <div style="font-size: 0.95rem; white-space: pre-wrap;">${data.experience}</div>
            </section>` : ''}
            
            ${(data['edu-degree'] || data['edu-college']) ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="color: #1e293b; font-size: 1.25rem; margin-bottom: 0.5rem; text-transform: uppercase;">Education</h2>
                <div style="font-size: 0.95rem;">
                    <strong style="display: block; font-size: 1.05em; color: #1e293b;">${data['edu-degree'] || ''} ${data['edu-department'] ? 'in ' + data['edu-department'] : ''}</strong>
                    <div style="color: #475569; margin-top: 0.2rem;">${data['edu-college'] || ''} ${data['edu-year'] ? ' | ' + data['edu-year'] : ''}</div>
                </div>
            </section>` : ''}

            ${data.skills ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="color: #1e293b; font-size: 1.25rem; margin-bottom: 0.5rem; text-transform: uppercase;">Skills</h2>
                <p style="margin: 0; font-size: 0.95rem;">${data.skills}</p>
            </section>` : ''}
            
            ${data.projects ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="color: #1e293b; font-size: 1.25rem; margin-bottom: 0.5rem; text-transform: uppercase;">Projects</h2>
                <div style="font-size: 0.95rem; white-space: pre-wrap;">${data.projects}</div>
            </section>` : ''}

            ${data.certifications ? `
            <section>
                <h2 style="color: #1e293b; font-size: 1.25rem; margin-bottom: 0.5rem; text-transform: uppercase;">Certifications</h2>
                <p style="margin: 0; font-size: 0.95rem;">${data.certifications}</p>
            </section>` : ''}
        </div>
    `,
    professional: (data) => `
        <div style="font-family: 'Times New Roman', Times, serif; color: #000; line-height: 1.5;">
            <header style="text-align: center; margin-bottom: 1.5rem;">
                <h1 style="margin: 0; font-size: 2.2rem; text-transform: uppercase;">${data.name || 'Your Name'}</h1>
                <p style="margin: 0.2rem 0; font-size: 1rem;">
                    ${data.location ? data.location + ' &bull; ' : ''} 
                    ${data.phone ? data.phone + ' &bull; ' : ''} 
                    ${data.email || ''}
                </p>
                <p style="margin: 0; font-size: 0.9rem;">
                    ${data.linkedin || ''} ${data.portfolio ? ' &bull; ' + data.portfolio : ''}
                </p>
            </header>
            
            ${data.summary ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="font-size: 1.2rem; border-bottom: 1px solid #000; margin-bottom: 0.5rem; padding-bottom: 0.2rem; text-transform: uppercase;">Summary</h2>
                <p style="margin: 0; font-size: 0.95rem;">${data.summary}</p>
            </section>` : ''}
            
            ${data.experience ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="font-size: 1.2rem; border-bottom: 1px solid #000; margin-bottom: 0.5rem; padding-bottom: 0.2rem; text-transform: uppercase;">Experience</h2>
                <div style="font-size: 0.95rem; white-space: pre-wrap;">${data.experience}</div>
            </section>` : ''}
            
            ${(data['edu-degree'] || data['edu-college']) ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="font-size: 1.2rem; border-bottom: 1px solid #000; margin-bottom: 0.5rem; padding-bottom: 0.2rem; text-transform: uppercase;">Education</h2>
                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <strong style="font-size: 1rem;">${data['edu-degree'] || ''} ${data['edu-department'] ? '- ' + data['edu-department'] : ''}</strong>
                    <span style="font-style: italic; font-size: 0.9rem;">${data['edu-year'] || ''}</span>
                </div>
                <div style="font-size: 0.95rem;">${data['edu-college'] || ''}</div>
            </section>` : ''}

            ${data.skills ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="font-size: 1.2rem; border-bottom: 1px solid #000; margin-bottom: 0.5rem; padding-bottom: 0.2rem; text-transform: uppercase;">Skills</h2>
                <p style="margin: 0; font-size: 0.95rem;">${data.skills}</p>
            </section>` : ''}
            
            ${data.projects ? `
            <section style="margin-bottom: 1.5rem;">
                <h2 style="font-size: 1.2rem; border-bottom: 1px solid #000; margin-bottom: 0.5rem; padding-bottom: 0.2rem; text-transform: uppercase;">Projects</h2>
                <div style="font-size: 0.95rem; white-space: pre-wrap;">${data.projects}</div>
            </section>` : ''}

            ${data.certifications ? `
            <section>
                <h2 style="font-size: 1.2rem; border-bottom: 1px solid #000; margin-bottom: 0.5rem; padding-bottom: 0.2rem; text-transform: uppercase;">Certifications</h2>
                <p style="margin: 0; font-size: 0.95rem;">${data.certifications}</p>
            </section>` : ''}
        </div>
    `,
    minimal: (data) => `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; line-height: 1.6; max-width: 800px; margin: 0 auto; display: flex; gap: 2rem;">
            <aside style="flex: 1; border-right: 1px solid #eee; padding-right: 2rem;">
                <h1 style="font-size: 2rem; margin: 0 0 1rem; font-weight: 300;">${data.name || 'Your Name'}</h1>
                <div style="font-size: 0.9rem; color: #666; margin-bottom: 2rem;">
                    ${data.email ? `<p style="margin: 0.2rem 0;">${data.email}</p>` : ''}
                    ${data.phone ? `<p style="margin: 0.2rem 0;">${data.phone}</p>` : ''}
                    ${data.location ? `<p style="margin: 0.2rem 0;">${data.location}</p>` : ''}
                    ${data.linkedin ? `<p style="margin: 0.2rem 0;">${data.linkedin}</p>` : ''}
                    ${data.portfolio ? `<p style="margin: 0.2rem 0;">${data.portfolio}</p>` : ''}
                </div>
                
                ${data.skills ? `
                <div style="margin-bottom: 2rem;">
                    <h3 style="font-size: 1rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.5rem;">Skills</h3>
                    <p style="font-size: 0.9rem; margin: 0; line-height: 1.4;">${data.skills}</p>
                </div>` : ''}

                ${data.certifications ? `
                <div>
                    <h3 style="font-size: 1rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.5rem;">Certifications</h3>
                    <p style="font-size: 0.9rem; margin: 0; line-height: 1.4;">${data.certifications}</p>
                </div>` : ''}
            </aside>
            <main style="flex: 2;">
                ${data.summary ? `
                <section style="margin-bottom: 2rem;">
                    <p style="font-size: 1rem; margin: 0; font-weight: 300;">${data.summary}</p>
                </section>` : ''}
                
                ${data.experience ? `
                <section style="margin-bottom: 2rem;">
                    <h3 style="font-size: 1rem; text-transform: uppercase; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; letter-spacing: 1px; margin-bottom: 1rem;">Experience</h3>
                    <div style="font-size: 0.95rem; white-space: pre-wrap;">${data.experience}</div>
                </section>` : ''}
                
                ${(data['edu-degree'] || data['edu-college']) ? `
                <section style="margin-bottom: 2rem;">
                    <h3 style="font-size: 1rem; text-transform: uppercase; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; letter-spacing: 1px; margin-bottom: 1rem;">Education</h3>
                    <div style="font-size: 0.95rem;">
                        <strong>${data['edu-degree'] || ''} ${data['edu-department'] ? '| ' + data['edu-department'] : ''}</strong><br>
                        ${data['edu-college'] || ''} <span style="color: #666; font-size: 0.85rem;">${data['edu-year'] ? '(' + data['edu-year'] + ')' : ''}</span>
                    </div>
                </section>` : ''}
                
                ${data.projects ? `
                <section>
                    <h3 style="font-size: 1rem; text-transform: uppercase; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; letter-spacing: 1px; margin-bottom: 1rem;">Projects</h3>
                    <div style="font-size: 0.95rem; white-space: pre-wrap;">${data.projects}</div>
                </section>` : ''}
            </main>
        </div>
    `,
    creative: (data) => `
        <div style="font-family: 'Poppins', sans-serif; color: #2d3748; line-height: 1.6;">
            <header style="background: linear-gradient(135deg, #d946ef, #8b5cf6); color: white; padding: 2rem; border-radius: 16px; margin-bottom: 2rem;">
                <h1 style="margin: 0; font-size: 2.5rem; font-weight: 700;">${data.name || 'Your Name'}</h1>
                <p style="margin: 0.5rem 0 0; font-size: 1.1rem; opacity: 0.9;">
                    ${data.email ? data.email + ' &bull; ' : ''} 
                    ${data.phone ? data.phone + ' &bull; ' : ''} 
                    ${data.location || ''}
                </p>
                ${(data.linkedin || data.portfolio) ? `
                <p style="margin: 0.2rem 0 0; font-size: 0.9rem; opacity: 0.8;">
                    ${data.linkedin || ''} ${data.portfolio ? ' &bull; ' + data.portfolio : ''}
                </p>` : ''}
            </header>
            
            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
                <div>
                    ${data.summary ? `
                    <section style="margin-bottom: 2rem;">
                        <h2 style="color: #d946ef; font-size: 1.3rem; margin-bottom: 0.5rem; display: inline-block; border-bottom: 3px solid #fdf4ff;">About Me</h2>
                        <p style="margin: 0; font-size: 0.95rem;">${data.summary}</p>
                    </section>` : ''}
                    
                    ${data.experience ? `
                    <section style="margin-bottom: 2rem;">
                        <h2 style="color: #d946ef; font-size: 1.3rem; margin-bottom: 0.5rem; display: inline-block; border-bottom: 3px solid #fdf4ff;">Experience</h2>
                        <div style="font-size: 0.95rem; white-space: pre-wrap;">${data.experience}</div>
                    </section>` : ''}
                    
                    ${data.projects ? `
                    <section style="margin-bottom: 2rem;">
                        <h2 style="color: #d946ef; font-size: 1.3rem; margin-bottom: 0.5rem; display: inline-block; border-bottom: 3px solid #fdf4ff;">Projects</h2>
                        <div style="font-size: 0.95rem; white-space: pre-wrap;">${data.projects}</div>
                    </section>` : ''}
                </div>
                
                <div>
                    ${(data['edu-degree'] || data['edu-college']) ? `
                    <section style="margin-bottom: 2rem; background: #fdf4ff; padding: 1.5rem; border-radius: 12px;">
                        <h2 style="color: #d946ef; font-size: 1.1rem; text-transform: uppercase; margin-top: 0; margin-bottom: 1rem;">Education</h2>
                        <div style="font-size: 0.9rem;">
                            <strong style="display: block; color: #8b5cf6;">${data['edu-degree'] || ''} ${data['edu-department'] || ''}</strong>
                            <div style="margin-top: 0.2rem;">${data['edu-college'] || ''}</div>
                            <div style="opacity: 0.7; font-size: 0.8rem; margin-top: 0.2rem;">${data['edu-year'] || ''}</div>
                        </div>
                    </section>` : ''}

                    ${data.skills ? `
                    <section style="margin-bottom: 2rem; background: #f8fafc; padding: 1.5rem; border-radius: 12px;">
                        <h2 style="color: #8b5cf6; font-size: 1.1rem; text-transform: uppercase; margin-top: 0; margin-bottom: 1rem;">Skills</h2>
                        <p style="margin: 0; font-size: 0.9rem;">${data.skills}</p>
                    </section>` : ''}

                    ${data.certifications ? `
                    <section style="background: #f8fafc; padding: 1.5rem; border-radius: 12px;">
                        <h2 style="color: #8b5cf6; font-size: 1.1rem; text-transform: uppercase; margin-top: 0; margin-bottom: 1rem;">Certifications</h2>
                        <p style="margin: 0; font-size: 0.9rem;">${data.certifications}</p>
                    </section>` : ''}
                </div>
            </div>
        </div>
    `
};
