# Language CSV Files Documentation

This document describes the three CSV files used in the astro-seo project for managing language-related data. Each file serves a distinct purpose with no overlapping data.

## File Overview

### 1. `languages.csv` (Main Language Data)
**Purpose:** Contains technical specifications, model configurations, and performance metrics for each language's AI implementation.

**Key Fields:**
- Basic info: `slug`, `language`, `language_native`, `flag`, `region`, `speakers`
- Performance: `accuracy`, `latency`, `wer` (Word Error Rate)
- Models: `asr_model`, `llm_model`, `tts_model`
- Partners: `partner_1`, `partner_2`, `eval_dataset`
- URLs: `embed_url`, `clone_bot_url`
- Relationships: `related_languages`, `benchmark_models`

**Usage:** Used by the main application to display language-specific AI capabilities, model performance, and embed live demos.

---

### 2. `language-layout.csv` (Typography & Display Information)
**Purpose:** Contains layout, typography, and locale-specific formatting information for proper text rendering and internationalization.

**Key Fields:**
- Script: `script_type`, `text_direction`, `writing_system`, `script_code`
- Standardization: `iso_639_1`, `iso_639_3`, `locale_code`
- Typography: `font_family`, `character_set`
- Formatting: `plural_forms`, `date_format`, `number_format`
- Features: `supports_rtl`

**Usage:** Used for:
- Proper font selection for different scripts (Latin, Devanagari, Ethiopic, etc.)
- Text direction handling (LTR/RTL)
- Locale-specific date and number formatting
- Character encoding specifications
- Future internationalization (i18n) support

**Example Row:**
```csv
hindi,Devanagari,ltr,Abugida,hi,hin,Deva,"'Noto Sans Devanagari', sans-serif",UTF-8,2,DD/MM/YYYY,"1,23,456.78",false,hi_IN
```

---

### 3. `language-ui-text.csv` (UI Strings for Internationalization)
**Purpose:** Contains all user-facing text strings from the application interface, organized for easy translation and customization.

**Key Fields:**
- `key`: Unique identifier for the text string (e.g., `header.nav.explore`)
- `section`: Component or page section (e.g., Header, Hero, FAQ)
- `english_text`: The English text content
- `description`: Short description of the text's purpose
- `context`: Where/how the text is used

**Usage:** Used for:
- Internationalization (i18n) - translating UI to different languages
- Content management and updates
- Maintaining consistent terminology across the site
- Documentation of all user-facing text
- Variables are marked with `{variable_name}` for dynamic content

**Example Rows:**
```csv
hero.cta.demo,Hero,Try Live Demo,Primary CTA,Main call-to-action button
faq.chatgpt.question,FAQ,"Does ChatGPT support {language} voice?",FAQ question,FAQ question with language variable
```

---

## Data Separation & No Overlaps

### What's in `languages.csv` ONLY:
- AI model names and versions
- Performance benchmarks (WER, accuracy percentages)
- Partner organizations
- Embed and clone URLs
- Semantic accuracy data

### What's in `language-layout.csv` ONLY:
- Script and writing system details
- ISO language codes
- Font specifications
- Text direction (RTL/LTR)
- Date/number formatting rules
- Locale codes

### What's in `language-ui-text.csv` ONLY:
- UI labels and button text
- Page headings and descriptions
- Navigation menu items
- FAQ questions and answers
- Footer and header content
- All static/translatable text

---

## Integration Examples

### Loading Language Layout Data
```typescript
import { loadLanguages } from './lib/languages';
import fs from 'fs';
import path from 'path';

function loadLanguageLayout(slug: string) {
  const csvPath = path.join(process.cwd(), 'src', 'language-layout.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.trim().split('\n');
  const headers = lines[0].split(',');

  // Find matching language layout
  return lines.slice(1)
    .map(line => {
      const values = line.split(',');
      const row: any = {};
      headers.forEach((header, i) => {
        row[header] = values[i] || '';
      });
      return row;
    })
    .find(row => row.slug === slug);
}
```

### Using UI Text
```typescript
// Future i18n integration
function getText(key: string, variables: Record<string, string> = {}) {
  // Load from language-ui-text.csv
  let text = uiTextMap[key];

  // Replace variables
  Object.entries(variables).forEach(([varName, value]) => {
    text = text.replace(`{${varName}}`, value);
  });

  return text;
}

// Usage:
getText('faq.chatgpt.question', { language: 'Swahili' });
// Output: "Does ChatGPT support Swahili voice?"
```

---

## Future Enhancements

### For `language-layout.csv`:
- Add `line_height` recommendations per script
- Add `word_break` rules
- Add `hyphenation` support flags
- Add `collation_rules` for sorting

### For `language-ui-text.csv`:
- Add translation columns (e.g., `spanish_text`, `french_text`)
- Add `character_limit` for UI constraints
- Add `tone` field (formal/informal)
- Add `screen_reader_text` for accessibility

---

## Maintenance Guidelines

1. **Adding a new language:**
   - Add row to `languages.csv` with AI model data
   - Add row to `language-layout.csv` with typography info
   - No changes needed to `language-ui-text.csv` (UI text is language-agnostic)

2. **Changing UI text:**
   - Update `language-ui-text.csv` only
   - Use variables `{like_this}` for dynamic content
   - Never hardcode text in components

3. **Updating typography:**
   - Update `language-layout.csv` only
   - Test font rendering with actual language text
   - Verify RTL support if applicable

---

## Schema Validation

Each CSV should be validated to ensure:
- No duplicate slugs/keys
- All required fields are present
- Font families are valid CSS
- ISO codes follow standards
- Variable names match between files
