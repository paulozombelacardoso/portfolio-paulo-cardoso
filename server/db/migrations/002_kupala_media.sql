-- Logótipo e captura do site da Kupala Solution (BD já semeada antes destes campos existirem)
UPDATE experiences
   SET company_logo_url = 'kupala/kupala-perfil-verde.png'
 WHERE id = 'kupala' AND company_logo_url = '';

UPDATE experiences
   SET photos = '["kupala/kupala-site.png"]'::jsonb
 WHERE id = 'kupala' AND photos = '[]'::jsonb;
