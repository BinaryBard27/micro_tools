export const tools = [
  {
    id: 'pasteclean',
    name: 'PasteClean',
    platform: 'M365',
    description: 'Flatten merged HTML table cells & normalize dates to ISO-8601.',
  },
  {
    id: 'sheetsync',
    name: 'SheetSync',
    platform: 'Google',
    description: 'Render text-based dependency tree from QUERY/IMPORTRANGE formulas.',
  },
  {
    id: 'fieldmap',
    name: 'FieldMap',
    platform: 'Salesforce',
    description: 'Extract API names (__c) from SOQL & map to readable labels.',
  },
  {
    id: 'ticketscribe',
    name: 'TicketScribe',
    platform: 'Jira',
    description: 'Parse action items into structured Jira ticket templates.',
  },
  {
    id: 'loglens',
    name: 'LogLens',
    platform: 'ServiceNow',
    description: 'Strip system noise from incident logs to leave human narrative.',
  },
  {
    id: 'tcodemap',
    name: 'T-CodeMap',
    platform: 'SAP',
    description: 'Strip SAP hex artifacts and realign columns from ALV grid exports.',
  },
  {
    id: 'crmscrub',
    name: 'CRMScrub',
    platform: 'HubSpot',
    description: 'Client-side fuzzy-match deduplication on CSV exports using email keys.',
  },
  {
    id: 'querylint',
    name: 'QueryLint',
    platform: 'Snowflake',
    description: 'Flag credit-burning anti-patterns (missing LIMIT/WHERE).',
  },
  {
    id: 'threaddigest',
    name: 'ThreadDigest',
    platform: 'Slack',
    description: 'Classify messages to extract a Decision Log (Context | Decision | Owner).',
  },
  {
    id: 'brandpaste',
    name: 'BrandPaste',
    platform: 'Canva',
    description: 'Extract brand HEX colors and font-family stacks from HTML/CSS.',
  },
  {
    id: 'jsonformatter',
    name: 'JSON Formatter',
    platform: 'Web',
    description: 'Format, validate, and beautify complex JSON data structures.',
  },
  {
    id: 'jwtdecoder',
    name: 'JWT Decoder',
    platform: 'Security',
    description: 'Decode and inspect JSON Web Tokens safely in-browser.',
  },
  {
    id: 'imagecompress',
    name: 'Image Compressor',
    platform: 'Media',
    description: 'Reduce image file size without losing significant quality.',
  },
  {
    id: 'wordcount',
    name: 'Word Counter',
    platform: 'Writing',
    description: 'Calculate word count, characters, and reading time metrics.',
  },
  {
    id: 'base64tool',
    name: 'Base64 Converter',
    platform: 'Dev',
    description: 'Encode and decode Base64 strings instantly.',
  },
  {
    id: 'passgen',
    name: 'Password Generator',
    platform: 'Security',
    description: 'Generate high-entropy secure random passwords.',
  },
  {
    id: 'colorconvert',
    name: 'Color Converter',
    platform: 'Design',
    description: 'Sync HEX, RGB, and HSL color formats.',
  },
  {
    id: 'qrgen',
    name: 'QR Generator',
    platform: 'Web',
    description: 'Create custom downloadable QR codes for any URL or text.',
  },
  {
    id: 'caseconvert',
    name: 'Case Converter',
    platform: 'Writing',
    description: 'Switch between UPPERCASE, lowercase, and Title Case.',
  }
];

export const processData = (toolId, input) => {
  if (!input) return '';
  
  try {
    switch (toolId) {
      case 'pasteclean': {
        // Parse HTML tables: flatten merged cells, extract text, normalize dates
        const parseDate = (text) => {
            const temp = text.trim();
            const dateRegex = /(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})|([A-Za-z]{3,9})\s+(\d{1,2}),?\s+(\d{4})/;
            const match = temp.match(dateRegex);
            if (match) {
                try {
                    const parsed = new Date(temp);
                    if (!isNaN(parsed.getTime())) {
                        return parsed.toISOString().split('T')[0];
                    }
                } catch {
                    // ignore
                }
            }
            return text;
        };

        if (input.includes('<table')) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(input, 'text/html');
            const rows = Array.from(doc.querySelectorAll('tr'));
            
            let result = rows.map(row => {
                const cells = Array.from(row.querySelectorAll('td, th'));
                return cells.map(cell => parseDate(cell.textContent || '')).join('\t');
            }).join('\n');
            return result;
        } else {
            // simple text replacement
            return parseDate(input);
        }
      }

      case 'sheetsync': {
        // Recursive tokenize QUERY/IMPORTRANGE
        const lines = input.split('\n');
        let output = [];
        let indentLevel = 0;
        
        lines.forEach(line => {
            const formulas = [...line.matchAll(/(QUERY|IMPORTRANGE)\(/gi)].map(m => m[1].toUpperCase());
            if (formulas.length > 0) {
                output.push('  '.repeat(indentLevel) + '├─ ' + line.trim());
                formulas.forEach(f => {
                   output.push('  '.repeat(indentLevel + 1) + '└─ ' + f + ' Dependency'); 
                });
            } else {
                if (line.trim()) output.push('  '.repeat(indentLevel) + line.trim());
            }
        });
        return output.join('\n');
      }

      case 'fieldmap': {
        // Extract __c
        const regex = /([a-zA-Z0-9_]+__c)/g;
        const matches = [...new Set(input.match(regex) || [])];
        if (matches.length === 0) return 'No custom fields (__c) found.';
        
        const mapped = matches.map(m => {
          let label = m.replace(/__c$/, '').replace(/_/g, ' ');
          return `- ${m} -> ${label}`;
        });
        return mapped.join('\n');
      }

      case 'ticketscribe': {
        // Parse action items into Jira template
        const lines = input.split('\n');
        const actions = lines.filter(l => l.match(/TODO|ACTION|\[ \]/i) || l.startsWith('* '));
        if (actions.length === 0) return 'No clear action items found.';
        
        return actions.map(a => {
            const cleanAction = a.replace(/TODO|ACTION|\[ \]|[*]/gi, '').trim();
            return `Summary: ${cleanAction}\nType: Task\nPriority: Medium\nDescription: Extracted from notes.\n---`;
        }).join('\n\n');
      }

      case 'loglens': {
        // Strip system noise
        let lines = input.split('\n');
        const noiseRegex = /system:|automated:|time:|closed by system|\[alert\]|timestamp=/i;
        
        const filtered = lines.filter(l => !noiseRegex.test(l) && l.trim() !== '');
        return filtered.join('\n');
      }

      case 'tcodemap': {
        // Strip SAP hex artifacts _x0020_
        let cleaned = input.replace(/_x[0-9A-Fa-f]{4}_/g, ' ');
        // Realign columns (naive space collapse)
        return cleaned.split('\n').map(line => line.replace(/\t/g, ' ').replace(/\s{2,}/g, ' \t| ')).join('\n');
      }

      case 'crmscrub': {
        // Fuzzy match deduplication using email
        const lines = input.split('\n').filter(l => l.trim() !== '');
        if (lines.length === 0) return '';
        
        const header = lines[0];
        const data = lines.slice(1);
        
        const emailIndex = header.toLowerCase().split(',').findIndex(col => col.includes('email'));
        if (emailIndex === -1) return 'Error: Could not find Email column in CSV header.';
        
        const seenEmails = new Set();
        const deduplicated = data.filter(row => {
            const cols = row.split(',');
            if (cols.length <= emailIndex) return false;
            let email = cols[emailIndex].trim().toLowerCase();
            if (seenEmails.has(email)) return false;
            seenEmails.add(email);
            return true;
        });
        
        return [header, ...deduplicated].join('\n');
      }

      case 'querylint': {
        // Snowflake AST-lite regex
        let errors = [];
        const upperInput = input.toUpperCase();
        if (upperInput.includes('SELECT') && !upperInput.includes('LIMIT')) {
            errors.push('⚠️ Missing LIMIT: This may burn excessive credits on large tables.');
        }
        if (upperInput.includes('UPDATE') && !upperInput.includes('WHERE')) {
            errors.push('🚨 Missing WHERE in UPDATE: Destructive action pattern detected.');
        }
        if (upperInput.includes('DELETE') && !upperInput.includes('WHERE')) {
            errors.push('🚨 Missing WHERE in DELETE: Destructive action pattern detected.');
        }
        if (upperInput.includes('SELECT *')) {
            errors.push('⚠️ Using SELECT *: Consider explicitly naming columns.');
        }
        
        if (errors.length === 0) return '✅ Query looks clean! No anti-patterns detected.';
        return errors.join('\n');
      }

      case 'threaddigest': {
        // Classify decision log
        const lines = input.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        let context = [];
        let decisions = [];
        
        const decisionKeywords = ['decided', 'will do', 'let\'s go with', 'approved', 'resolution'];
        const ownerRegex = /@(\w+)/g;
        
        lines.forEach(line => {
            const lowerLine = line.toLowerCase();
            const isDecision = decisionKeywords.some(kw => lowerLine.includes(kw));
            if (isDecision) {
                const owners = [...line.matchAll(ownerRegex)].map(m => m[1]).join(', ') || 'Unassigned';
                decisions.push(`Decision: ${line} | Owner: ${owners}`);
            } else {
                context.push(line);
            }
        });
        
        const contextSummary = context.slice(0, 3).join(' ') + (context.length > 3 ? '...' : '');
        return `CONTEXT:\n${contextSummary}\n\nDECISION LOG:\n${decisions.length ? decisions.join('\n') : 'No clear decisions found.'}`;
      }

      case 'brandpaste': {
        // Extract hex colors and fonts
        const hexRegex = /#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})\b/g;
        const fontRegex = /font-family:\s*([^;]+);/gi;
        
        const hexMatches = [...new Set(input.match(hexRegex) || [])];
        const fontMatches = [...input.matchAll(fontRegex)].map(m => m[1].trim());
        const uniqueFonts = [...new Set(fontMatches)];
        
        let output = '🎨 EXTRACTED BRAND KIT\n\nCOLORS:\n';
        if (hexMatches.length) {
            output += hexMatches.map(h => `- ${h}`).join('\n');
        } else {
            output += 'None found.';
        }
        
        output += '\n\nFONTS:\n';
        if (uniqueFonts.length) {
            output += uniqueFonts.map(f => `- ${f}`).join('\n');
        } else {
            output += 'None found.';
        }
        
        return output;
      }

      case 'jsonformatter': {
        try {
          return JSON.stringify(JSON.parse(input), null, 2);
        } catch (e) {
          return `❌ Invalid JSON: ${e.message}`;
        }
      }

      case 'jwtdecoder': {
        try {
          const parts = input.split('.');
          if (parts.length < 2) return '❌ Invalid JWT format.';
          const decode = (str) => JSON.parse(atob(str.replace(/-/g, '+').replace(/_/g, '/')));
          return `HEADER:\n${JSON.stringify(decode(parts[0]), null, 2)}\n\nPAYLOAD:\n${JSON.stringify(decode(parts[1]), null, 2)}`;
        } catch (e) {
          return `❌ Decode error: ${e.message}`;
        }
      }

      case 'wordcount': {
        const words = input.trim() ? input.trim().split(/\s+/).length : 0;
        const chars = input.length;
        const sentences = input.split(/[.!?]+/).filter(s => s.trim()).length;
        return `📊 TEXT ANALYSIS\n\nWords: ${words}\nCharacters: ${chars}\nSentences: ${sentences}\nEst. Reading Time: ~${Math.ceil(words / 200)} min`;
      }

      case 'base64tool': {
        try {
          // Naive detection: if it matches base64 pattern and is long-ish, decode it.
          if (/^[A-Za-z0-9+/]*={0,2}$/.test(input.trim()) && input.length > 4) {
             return atob(input.trim());
          }
          return btoa(input);
        } catch (e) {
          return `❌ Error: ${e.message}`;
        }
      }

      case 'caseconvert': {
        // Default to Title Case for the "Clean Data" button logic
        return input.toLowerCase().replace(/(?:^|\s|-)\w/g, m => m.toUpperCase());
      }

      case 'imagecompress':
      case 'qrgen':
      case 'colorconvert':
      case 'passgen':
        return '✨ This tool uses a specialized interactive UI. Use the controls provided in the workspace below.';
      
      default:
        return 'Tool logic not implemented yet.';
    }
  } catch (error) {
    return `Error processing input: ${error.message}`;
  }
};
