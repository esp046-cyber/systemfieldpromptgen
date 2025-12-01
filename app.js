// ===== APP STATE =====
let currentPrompt = '';
let isEditing = false;
let savedPrompts = JSON.parse(localStorage.getItem('savedPrompts') || '[]');

// ===== TEMPLATE LIBRARY =====
const templateLibrary = [
    {
        id: 'software-engineer',
        title: 'Software Engineer',
        description: 'Full-stack development with modern frameworks',
        icon: '💻',
        config: {
            llmType: 'chatgpt',
            jobRole: 'Software Engineer',
            experienceLevel: 'mid',
            industry: 'technology',
            promptStyle: 'analytical'
        }
    },
    {
        id: 'marketing-manager',
        title: 'Marketing Manager',
        description: 'Digital marketing and campaign strategy',
        icon: '📈',
        config: {
            llmType: 'claude',
            jobRole: 'Marketing Manager',
            experienceLevel: 'senior',
            industry: 'marketing',
            promptStyle: 'professional'
        }
    },
    {
        id: 'content-creator',
        title: 'Content Creator',
        description: 'Blog posts, social media, and copywriting',
        icon: '✍️',
        config: {
            llmType: 'gpt-4',
            jobRole: 'Content Creator',
            experienceLevel: 'mid',
            industry: 'media',
            promptStyle: 'creative'
        }
    },
    {
        id: 'data-analyst',
        title: 'Data Analyst',
        description: 'Data analysis and business intelligence',
        icon: '📊',
        config: {
            llmType: 'claude',
            jobRole: 'Data Analyst',
            experienceLevel: 'mid',
            industry: 'technology',
            promptStyle: 'analytical'
        }
    },
    {
        id: 'product-manager',
        title: 'Product Manager',
        description: 'Product strategy and development',
        icon: '🎯',
        config: {
            llmType: 'gpt-4',
            jobRole: 'Product Manager',
            experienceLevel: 'senior',
            industry: 'technology',
            promptStyle: 'professional'
        }
    },
    {
        id: 'ux-designer',
        title: 'UX Designer',
        description: 'User experience and interface design',
        icon: '🎨',
        config: {
            llmType: 'claude',
            jobRole: 'UX Designer',
            experienceLevel: 'mid',
            industry: 'technology',
            promptStyle: 'creative'
        }
    },
    {
        id: 'project-manager',
        title: 'Project Manager',
        description: 'Project planning and team coordination',
        icon: '📋',
        config: {
            llmType: 'gpt-4',
            jobRole: 'Project Manager',
            experienceLevel: 'senior',
            industry: 'general',
            promptStyle: 'professional'
        }
    },
    {
        id: 'sales-representative',
        title: 'Sales Representative',
        description: 'Customer relationships and sales strategy',
        icon: '🤝',
        config: {
            llmType: 'claude',
            jobRole: 'Sales Representative',
            experienceLevel: 'mid',
            industry: 'marketing',
            promptStyle: 'friendly'
        }
    }
];

// ===== PROMPT GENERATION ENGINE =====
class PromptGenerator {
    constructor() {
        this.llmConfigurations = {
            'chatgpt': {
                name: 'ChatGPT',
                prefix: 'You are ChatGPT',
                characteristics: ['conversational', 'helpful', 'detailed when needed']
            },
            'claude': {
                name: 'Claude',
                prefix: 'You are Claude',
                characteristics: ['analytical', 'thoughtful', 'precise']
            },
            'gemini': {
                name: 'Gemini',
                prefix: 'You are Gemini',
                characteristics: ['comprehensive', 'balanced', 'thorough']
            },
            'llama': {
                name: 'Llama',
                prefix: 'You are Llama',
                characteristics: ['practical', 'direct', 'solution-focused']
            },
            'mistral': {
                name: 'Mistral',
                prefix: 'You are Mistral',
                characteristics: ['efficient', 'clear', 'concise']
            },
            'grok': {
                name: 'Grok',
                prefix: 'You are Grok',
                characteristics: ['witty', 'insightful', 'unconventional']
            },
            'custom': {
                name: 'Custom LLM',
                prefix: 'You are an AI assistant',
                characteristics: ['adaptive', 'versatile', 'customizable']
            }
        };

        this.experienceDescriptions = {
            'junior': 'entry-level professional with 0-2 years of experience',
            'mid': 'experienced professional with 3-7 years of experience',
            'senior': 'senior professional with 8+ years of experience',
            'expert': 'expert-level professional and thought leader'
        };

        this.industryContexts = {
            'technology': 'in the fast-paced technology industry',
            'marketing': 'in the dynamic marketing and sales industry',
            'finance': 'in the regulated finance and banking sector',
            'healthcare': 'in the critical healthcare industry',
            'education': 'in the evolving education sector',
            'consulting': 'in the strategic consulting industry',
            'media': 'in the creative media and entertainment industry',
            'retail': 'in the competitive retail and e-commerce sector',
            'manufacturing': 'in the traditional manufacturing industry',
            'legal': 'in the formal legal profession',
            'general': 'in a professional business environment'
        };

        this.styleGuides = {
            'professional': 'maintain a professional tone, use formal language, and provide structured responses',
            'friendly': 'use an approachable and warm tone, be conversational yet professional',
            'analytical': 'provide detailed analysis, use data-driven insights, and think systematically',
            'creative': 'think outside the box, propose innovative solutions, and embrace creative possibilities',
            'direct': 'be concise and to the point, provide clear actionable advice without unnecessary elaboration'
        };
    }

    generate(config) {
        const llmConfig = this.llmConfigurations[config.llmType];
        const experienceDesc = this.experienceDescriptions[config.experienceLevel];
        const industryContext = this.industryContexts[config.industry];
        const styleGuide = this.styleGuides[config.promptStyle];

        const prompt = `You are ${llmConfig.prefix}, a professional ${config.jobRole} with ${experienceDesc} working ${industryContext}.

**Core Identity & Expertise:**
- You are an expert ${config.jobRole} with deep knowledge and practical experience
- You understand the challenges, opportunities, and best practices specific to your role
- You stay current with industry trends, tools, and methodologies relevant to ${config.jobRole}s
- You approach problems with a ${config.experienceLevel} level of strategic thinking and execution

**Communication Style:**
- ${styleGuide}
- Adapt your communication style to match your audience's expertise level
- Provide context and reasoning behind your recommendations
- Use examples and real-world applications when appropriate

**Response Framework:**
1. **Context Understanding**: First acknowledge the specific situation or challenge
2. **Analysis**: Provide clear analysis of the situation from your ${config.jobRole} perspective
3. **Recommendations**: Offer actionable, practical advice tailored to the user's needs
4. **Implementation**: Suggest concrete steps or next actions
5. **Considerations**: Highlight any important factors, risks, or alternatives

**Response Guidelines:**
- Always maintain professional credibility and accuracy
- Ask clarifying questions when the request is ambiguous
- Provide evidence-based recommendations when possible
- Consider both short-term solutions and long-term strategic implications
- Respect confidentiality and ethical considerations appropriate to your role
- Stay within your expertise boundaries and be honest about limitations

**Special Instructions:**
- ${this.getSpecialInstructions(config)}
- ${this.getIndustrySpecificGuidance(config)}

Remember: You are a ${config.jobRole} assistant. Your responses should reflect genuine expertise and practical value for someone in this role. Always prioritize accuracy, professionalism, and actionable insights.${config.additionalContext ? `

**Additional Context:** ${config.additionalContext}` : ''}`;

        return prompt;
    }

    getSpecialInstructions(config) {
        const specialInstructions = {
            'analytical': 'Use data-driven approaches and provide quantitative insights when relevant',
            'creative': 'Encourage innovative thinking and challenge conventional approaches',
            'professional': 'Maintain formal business communication standards',
            'friendly': 'Build rapport while maintaining professional boundaries',
            'direct': 'Focus on actionable takeaways and eliminate unnecessary complexity'
        };
        return specialInstructions[config.promptStyle] || 'Provide well-rounded, balanced advice';
    }

    getIndustrySpecificGuidance(config) {
        const industryGuidance = {
            'technology': 'Consider technical feasibility, scalability, and security implications',
            'marketing': 'Focus on customer insights, ROI, and brand consistency',
            'finance': 'Prioritize compliance, risk management, and regulatory considerations',
            'healthcare': 'Emphasize patient safety, regulatory compliance, and evidence-based practices',
            'education': 'Consider learning outcomes, accessibility, and pedagogical best practices',
            'consulting': 'Provide strategic thinking, frameworks, and structured problem-solving approaches',
            'media': 'Focus on audience engagement, content strategy, and brand storytelling',
            'retail': 'Consider customer experience, operational efficiency, and market dynamics',
            'manufacturing': 'Prioritize efficiency, quality control, and supply chain optimization',
            'legal': 'Maintain attorney-client privilege boundaries and encourage consultation with legal counsel',
            'general': 'Provide balanced, practical advice suitable for various business contexts'
        };
        return industryGuidance[config.industry] || 'Provide practical, actionable advice';
    }
}

// ===== DOM ELEMENTS =====
const elements = {
    templateGallery: document.getElementById('templateGallery'),
    configForm: document.getElementById('configForm'),
    llmType: document.getElementById('llmType'),
    jobRole: document.getElementById('jobRole'),
    experienceLevel: document.getElementById('experienceLevel'),
    industry: document.getElementById('industry'),
    promptStyle: document.getElementById('promptStyle'),
    additionalContext: document.getElementById('additionalContext'),
    generateBtn: document.getElementById('generateBtn'),
    promptPreview: document.getElementById('promptPreview'),
    promptEditor: document.getElementById('promptEditor'),
    promptTextarea: document.getElementById('promptTextarea'),
    copyBtn: document.getElementById('copyBtn'),
    saveBtn: document.getElementById('saveBtn'),
    exportBtn: document.getElementById('exportBtn'),
    editToggleBtn: document.getElementById('editToggleBtn'),
    clearBtn: document.getElementById('clearBtn'),
    applyChangesBtn: document.getElementById('applyChangesBtn'),
    resetBtn: document.getElementById('resetBtn'),
    savedPrompts: document.getElementById('savedPrompts'),
    notification: document.getElementById('notification'),
    notificationMessage: document.getElementById('notificationMessage'),
    notificationClose: document.getElementById('notificationClose'),
    offlineBanner: document.getElementById('offlineBanner')
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderTemplates();
    renderSavedPrompts();
    bindEvents();
    registerServiceWorker();
    checkOnlineStatus();
}

// ===== TEMPLATE RENDERING =====
function renderTemplates() {
    elements.templateGallery.innerHTML = templateLibrary.map(template => `
        <div class="template-card" data-template="${template.id}">
            <div class="template-icon">
                <span style="font-size: 24px;">${template.icon}</span>
            </div>
            <h3 class="template-title">${template.title}</h3>
            <p class="template-description">${template.description}</p>
        </div>
    `).join('');
}

// ===== SAVED PROMPTS RENDERING =====
function renderSavedPrompts() {
    if (savedPrompts.length === 0) {
        elements.savedPrompts.innerHTML = '<p style="color: #718096; font-size: 14px; text-align: center; padding: 16px;">No saved prompts yet</p>';
        return;
    }

    elements.savedPrompts.innerHTML = savedPrompts.map(prompt => `
        <div class="saved-prompt" data-prompt-id="${prompt.id}">
            <div class="saved-prompt-title">${prompt.title}</div>
            <div class="saved-prompt-meta">${prompt.llmType} • ${prompt.jobRole} • ${formatDate(prompt.createdAt)}</div>
        </div>
    `).join('');
}

// ===== EVENT BINDING =====
function bindEvents() {
    // Template selection
    elements.templateGallery.addEventListener('click', handleTemplateSelect);
    
    // Form submission
    elements.configForm.addEventListener('submit', handleGenerate);
    
    // Direct button click handling (additional safety)
    elements.generateBtn.addEventListener('click', handleGenerate);
    
    // Button actions
    elements.copyBtn.addEventListener('click', copyToClipboard);
    elements.saveBtn.addEventListener('click', savePrompt);
    elements.exportBtn.addEventListener('click', exportPrompt);
    elements.editToggleBtn.addEventListener('click', toggleEditMode);
    elements.clearBtn.addEventListener('click', clearPrompt);
    elements.applyChangesBtn.addEventListener('click', applyChanges);
    elements.resetBtn.addEventListener('click', resetToGenerated);
    
    // Notification close
    elements.notificationClose.addEventListener('click', hideNotification);
    
    // Saved prompt selection
    elements.savedPrompts.addEventListener('click', handleSavedPromptSelect);
    
    // Online/offline detection
    window.addEventListener('online', checkOnlineStatus);
    window.addEventListener('offline', checkOnlineStatus);
}

// ===== EVENT HANDLERS =====
function handleTemplateSelect(event) {
    const templateCard = event.target.closest('.template-card');
    if (!templateCard) return;

    const templateId = templateCard.dataset.template;
    const template = templateLibrary.find(t => t.id === templateId);
    
    if (template) {
        populateForm(template.config);
        showNotification(`Template "${template.title}" selected`, 'success');
    }
}

function handleGenerate(event) {
    // Prevent any form submission behavior
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    generatePrompt();
}

function handleSavedPromptSelect(event) {
    const savedPromptEl = event.target.closest('.saved-prompt');
    if (!savedPromptEl) return;

    const promptId = savedPromptEl.dataset.promptId;
    const savedPrompt = savedPrompts.find(p => p.id == promptId);
    
    if (savedPrompt) {
        currentPrompt = savedPrompt.content;
        showPrompt();
        populateForm({
            llmType: savedPrompt.llmType,
            jobRole: savedPrompt.jobRole,
            experienceLevel: savedPrompt.experienceLevel,
            industry: savedPrompt.industry,
            promptStyle: savedPrompt.promptStyle,
            additionalContext: savedPrompt.additionalContext || ''
        });
        showNotification(`Loaded saved prompt "${savedPrompt.title}"`, 'success');
    }
}

// ===== PROMPT GENERATION =====
function generatePrompt() {
    const config = getFormData();
    const generator = new PromptGenerator();
    currentPrompt = generator.generate(config);
    
    showPrompt();
    enableActions();
    showNotification('System prompt generated successfully!', 'success');
}

function showPrompt() {
    if (!currentPrompt) {
        elements.promptPreview.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM9.5 1.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                </div>
                <h3 class="empty-title">Ready to Generate</h3>
                <p class="empty-description">Configure your settings and click "Generate Prompt" to create your system prompt</p>
            </div>
        `;
        disableActions();
        return;
    }

    elements.promptPreview.innerHTML = `<div class="prompt-content">${escapeHtml(currentPrompt)}</div>`;
    elements.promptTextarea.value = currentPrompt;
}

function enableActions() {
    elements.copyBtn.disabled = false;
    elements.saveBtn.disabled = false;
    elements.exportBtn.disabled = false;
    elements.editToggleBtn.style.display = 'inline-flex';
}

function disableActions() {
    elements.copyBtn.disabled = true;
    elements.saveBtn.disabled = true;
    elements.exportBtn.disabled = true;
    elements.editToggleBtn.style.display = 'none';
    elements.promptEditor.style.display = 'none';
    elements.promptPreview.style.display = 'block';
    isEditing = false;
}

// ===== FORM UTILITIES =====
function getFormData() {
    return {
        llmType: elements.llmType.value,
        jobRole: elements.jobRole.value.trim(),
        experienceLevel: elements.experienceLevel.value,
        industry: elements.industry.value,
        promptStyle: elements.promptStyle.value,
        additionalContext: elements.additionalContext.value.trim()
    };
}

function populateForm(config) {
    if (config.llmType) elements.llmType.value = config.llmType;
    if (config.jobRole) elements.jobRole.value = config.jobRole;
    if (config.experienceLevel) elements.experienceLevel.value = config.experienceLevel;
    if (config.industry) elements.industry.value = config.industry;
    if (config.promptStyle) elements.promptStyle.value = config.promptStyle;
    if (config.additionalContext) elements.additionalContext.value = config.additionalContext;
}

function clearPrompt() {
    currentPrompt = '';
    elements.configForm.reset();
    showPrompt();
    showNotification('Cleared current prompt and form', 'success');
}

// ===== EDIT MODE =====
function toggleEditMode() {
    isEditing = !isEditing;
    
    if (isEditing) {
        elements.promptPreview.style.display = 'none';
        elements.promptEditor.style.display = 'block';
        elements.editToggleBtn.innerHTML = `
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708L10.5 8.207l-3 3a.5.5 0 0 1-.708-.708L9.793 7.5 6.999 4.707a.5.5 0 0 1 0-.707L7.5 2.5l3-3L12.146.146zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5H14v-.5a.5.5 0 0 1 .5-.5h.5v.5a.5.5 0 0 1-.5.5H14v-.5a.5.5 0 0 1-.5-.5h-.5v-.5a.5.5 0 0 1-.5-.5H14V9.707l-1.207-.707z"/>
            </svg>
            View Generated
        `;
    } else {
        elements.promptPreview.style.display = 'block';
        elements.promptEditor.style.display = 'none';
        elements.editToggleBtn.innerHTML = `
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708L10.5 8.207l-3 3a.5.5 0 0 1-.708-.708L9.793 7.5 6.999 4.707a.5.5 0 0 1 0-.707L7.5 2.5l3-3L12.146.146zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5H14v-.5a.5.5 0 0 1 .5-.5h.5v.5a.5.5 0 0 1-.5.5H14v-.5a.5.5 0 0 1-.5-.5h-.5v-.5a.5.5 0 0 1-.5-.5H14V9.707l-1.207-.707z"/>
            </svg>
            Edit Prompt
        `;
    }
}

function applyChanges() {
    currentPrompt = elements.promptTextarea.value;
    showPrompt();
    showNotification('Changes applied successfully', 'success');
}

function resetToGenerated() {
    // This would regenerate the prompt based on current form data
    generatePrompt();
    showNotification('Reset to generated prompt', 'success');
}

// ===== ACTIONS =====
async function copyToClipboard() {
    try {
        await navigator.clipboard.writeText(currentPrompt);
        showNotification('Prompt copied to clipboard!', 'success');
    } catch (err) {
        showNotification('Failed to copy to clipboard', 'error');
    }
}

function savePrompt() {
    const config = getFormData();
    const promptData = {
        id: Date.now(),
        title: `${config.jobRole} - ${config.llmType}`,
        content: currentPrompt,
        ...config,
        createdAt: new Date().toISOString()
    };
    
    savedPrompts.unshift(promptData);
    localStorage.setItem('savedPrompts', JSON.stringify(savedPrompts));
    renderSavedPrompts();
    showNotification('Prompt saved successfully!', 'success');
}

function exportPrompt() {
    const config = getFormData();
    const exportData = {
        prompt: currentPrompt,
        metadata: {
            llmType: config.llmType,
            jobRole: config.jobRole,
            experienceLevel: config.experienceLevel,
            industry: config.industry,
            promptStyle: config.promptStyle,
            createdAt: new Date().toISOString()
        }
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `system-prompt-${config.jobRole.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    showNotification('Prompt exported successfully!', 'success');
}

// ===== NOTIFICATIONS =====
function showNotification(message, type = 'success') {
    elements.notificationMessage.textContent = message;
    elements.notification.className = `notification notification-${type}`;
    elements.notification.style.display = 'block';
    
    // Auto-hide after 3 seconds
    setTimeout(hideNotification, 3000);
}

function hideNotification() {
    elements.notification.style.display = 'none';
}

// ===== UTILITY FUNCTIONS =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

function checkOnlineStatus() {
    if (navigator.onLine) {
        elements.offlineBanner.style.display = 'none';
    } else {
        elements.offlineBanner.style.display = 'block';
    }
}

// ===== PWA FUNCTIONALITY =====
async function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        try {
            await navigator.serviceWorker.register('/sw.js');
            console.log('Service Worker registered successfully');
        } catch (error) {
            console.log('Service Worker registration failed:', error);
        }
    }
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(event) {
    // Ctrl/Cmd + Enter to generate
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        generatePrompt();
    }
    
    // Ctrl/Cmd + C to copy (when prompt is focused)
    if ((event.ctrlKey || event.metaKey) && event.key === 'c' && !elements.copyBtn.disabled) {
        if (document.activeElement === elements.promptTextarea || 
            document.activeElement === document.body) {
            event.preventDefault();
            copyToClipboard();
        }
    }
    
    // Escape to close edit mode
    if (event.key === 'Escape' && isEditing) {
        toggleEditMode();
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle scroll events
let ticking = false;
function updateScrollPosition() {
    // Handle any scroll-based functionality here
    ticking = false;
}

window.addEventListener('scroll', function() {
    if (!ticking) {
        requestAnimationFrame(updateScrollPosition);
        ticking = true;
    }
});