// Midi-QOL OverTime Generator Script

const STORAGE_KEY = 'midi-overtime-presets';

document.addEventListener('DOMContentLoaded', () => {
    initToggleButtons();
    initCheckboxes();
    initFormListeners();
    initStorageListeners();
    loadPresetList();
    generateOutput();
});

// Initialize toggle button functionality
function initToggleButtons() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;
            const value = btn.dataset.value;
            const group = btn.parentElement;
            
            // Update active state
            group.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update hidden input
            document.getElementById(target).value = value;
            
            // Regenerate output
            generateOutput();
        });
    });
}

// Initialize checkbox functionality
function initCheckboxes() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', generateOutput);
    });
}

// Initialize form input listeners
function initFormListeners() {
    const inputs = document.querySelectorAll('input[type="text"], textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('input', generateOutput);
        input.addEventListener('change', generateOutput);
    });
    
    // Copy button
    document.getElementById('copyBtn').addEventListener('click', copyToClipboard);
}

// Get selected save abilities
function getSaveAbilities() {
    const checkboxes = document.querySelectorAll('input[data-group="saveAbility"]:checked');
    const abilities = Array.from(checkboxes).map(cb => cb.value);
    return abilities.join('|');
}

// Generate the OverTime string
function generateOutput() {
    const params = [];
    
    // Core Parameters
    const turn = document.getElementById('turn').value;
    const label = document.getElementById('label').value.trim();
    const applyCondition = document.getElementById('applyCondition').value.trim();
    
    // Damage Parameters
    const damageRoll = document.getElementById('damageRoll').value.trim();
    const damageType = document.getElementById('damageType').value;
    const damageBeforeSave = document.getElementById('damageBeforeSave').value;
    const saveDamage = document.getElementById('saveDamage').value;
    
    // Save/Check Parameters
    const saveDC = document.getElementById('saveDC').value.trim();
    const saveAbility = getSaveAbilities();
    const rollType = document.getElementById('rollType').value;
    const saveMagic = document.getElementById('saveMagic').value;
    const saveRemove = document.getElementById('saveRemove').value;
    
    // Action Save Parameters
    const actionSave = document.getElementById('actionSave').value;
    
    // Display Parameters
    const chatFlavor = document.getElementById('chatFlavor').value.trim();
    const rollMode = document.getElementById('rollMode').value;
    const actionType = document.getElementById('actionType').value;
    
    // Advanced Parameters
    const removeCondition = document.getElementById('removeCondition').value.trim();
    const itemName = document.getElementById('itemName').value.trim();
    const macro = document.getElementById('macro').value.trim();
    const killAnim = document.getElementById('killAnim').value;
    const allowIncapacitated = document.getElementById('allowIncapacitated').value;
    const fastForwardDamage = document.getElementById('fastForwardDamage').value;
    const fastForwardAttack = document.getElementById('fastForwardAttack').value;
    
    // Build parameters array
    // turn
    params.push(`turn=${turn}`);
    
    // label (wrap in quotes if contains spaces)
    if (label) {
        const labelValue = label.includes(' ') ? `"${label}"` : label;
        params.push(`label=${labelValue}`);
    }
    
    // applyCondition
    if (applyCondition) {
        params.push(`applyCondition=${applyCondition}`);
    }
    
    // damageRoll
    if (damageRoll) {
        params.push(`damageRoll=${damageRoll}`);
    }
    
    // damageType (only if damageRoll is set)
    if (damageRoll) {
        params.push(`damageType=${damageType}`);
    }
    
    // damageBeforeSave (only include if true, since false is default)
    if (damageBeforeSave === 'true') {
        params.push(`damageBeforeSave=true`);
    }
    
    // saveDamage (only if not default 'nodamage')
    if (saveDamage !== 'nodamage') {
        params.push(`saveDamage=${saveDamage}`);
    }
    
    // saveDC
    if (saveDC) {
        params.push(`saveDC=${saveDC}`);
    }
    
    // saveAbility
    if (saveAbility) {
        params.push(`saveAbility=${saveAbility}`);
    }
    
    // rollType (only if set and not using default behavior)
    if (rollType) {
        params.push(`rollType=${rollType}`);
    }
    
    // saveMagic (only if true, since false is default)
    if (saveMagic === 'true') {
        params.push(`saveMagic=true`);
    }
    
    // saveRemove (only if false, since true is default)
    if (saveRemove === 'false') {
        params.push(`saveRemove=false`);
    }
    
    // actionSave
    if (actionSave) {
        params.push(`actionSave=${actionSave}`);
    }
    
    // chatFlavor (wrap in quotes if contains spaces)
    if (chatFlavor) {
        const flavorValue = chatFlavor.includes(' ') ? `"${chatFlavor}"` : chatFlavor;
        params.push(`chatFlavor=${flavorValue}`);
    }
    
    // rollMode
    if (rollMode) {
        params.push(`rollMode=${rollMode}`);
    }
    
    // actionType (only if set and not default 'other')
    if (actionType && actionType !== 'other') {
        params.push(`actionType=${actionType}`);
    }
    
    // removeCondition
    if (removeCondition) {
        params.push(`removeCondition=${removeCondition}`);
    }
    
    // itemName (wrap in quotes if contains spaces)
    if (itemName) {
        const itemValue = itemName.includes(' ') ? `"${itemName}"` : itemName;
        params.push(`itemName=${itemValue}`);
    }
    
    // macro
    if (macro) {
        params.push(`macro=${macro}`);
    }
    
    // killAnim (only if true, since false is default)
    if (killAnim === 'true') {
        params.push(`killAnim=true`);
    }
    
    // allowIncapacitated (only if false, since true is default)
    if (allowIncapacitated === 'false') {
        params.push(`allowIncapacitated=false`);
    }
    
    // fastForwardDamage (only if explicitly set)
    if (fastForwardDamage !== '') {
        params.push(`fastForwardDamage=${fastForwardDamage}`);
    }
    
    // fastForwardAttack (only if explicitly set)
    if (fastForwardAttack !== '') {
        params.push(`fastForwardAttack=${fastForwardAttack}`);
    }
    
    // Join with comma and space
    const output = params.join(', ');
    
    // Update output display
    document.getElementById('output').textContent = output;
}

// Copy to clipboard functionality
async function copyToClipboard() {
    const output = document.getElementById('output').textContent;
    const copyBtn = document.getElementById('copyBtn');
    const copyHint = document.getElementById('copyHint');
    
    try {
        await navigator.clipboard.writeText(output);
        
        // Visual feedback
        copyBtn.classList.add('copied');
        copyBtn.querySelector('span').textContent = '已复制';
        copyHint.textContent = '✓ 已复制到剪贴板';
        copyHint.classList.add('success');
        
        // Reset after delay
        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtn.querySelector('span').textContent = '复制';
            copyHint.textContent = '点击按钮复制到剪贴板';
            copyHint.classList.remove('success');
        }, 2000);
    } catch (err) {
        console.error('Failed to copy:', err);
        copyHint.textContent = '复制失败，请手动复制';
    }
}

// ============================================
// Storage Functions
// ============================================

function initStorageListeners() {
    document.getElementById('saveBtn').addEventListener('click', savePreset);
    document.getElementById('loadBtn').addEventListener('click', loadPreset);
    document.getElementById('deleteBtn').addEventListener('click', deletePreset);
    document.getElementById('importBtn').addEventListener('click', importFromString);
}

function importFromString() {
    const textarea = document.getElementById('importString');
    const str = textarea.value.trim();
    
    if (!str) {
        showStorageHint('请粘贴要导入的字符串', 'error');
        return;
    }
    
    try {
        parseAndApplyOvertime(str);
        textarea.value = ''; // Clear after successful import
        showStorageHint('✓ 字符串已解析并导入', 'success');
    } catch (err) {
        console.error('Import error:', err);
        showStorageHint('解析失败，请检查字符串格式', 'error');
    }
}

function getPresets() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
}

function savePresets(presets) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
}

function loadPresetList() {
    const presets = getPresets();
    const select = document.getElementById('loadSelect');
    
    // Clear existing options except the first one
    select.innerHTML = '<option value="">-- 选择预设 --</option>';
    
    // Add saved presets
    Object.keys(presets).sort().forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
    });
}

function savePreset() {
    const nameInput = document.getElementById('saveName');
    const name = nameInput.value.trim();
    const hint = document.getElementById('storageHint');
    
    if (!name) {
        showStorageHint('请输入预设名称', 'error');
        return;
    }
    
    const output = document.getElementById('output').textContent;
    const presets = getPresets();
    
    // Check if overwriting
    if (presets[name]) {
        if (!confirm(`预设 "${name}" 已存在，是否覆盖？`)) {
            return;
        }
    }
    
    presets[name] = output;
    savePresets(presets);
    loadPresetList();
    
    // Select the saved preset
    document.getElementById('loadSelect').value = name;
    
    // Clear input and show success
    nameInput.value = '';
    showStorageHint(`✓ 预设 "${name}" 已保存`, 'success');
}

function loadPreset() {
    const select = document.getElementById('loadSelect');
    const name = select.value;
    
    if (!name) {
        showStorageHint('请选择要加载的预设', 'error');
        return;
    }
    
    const presets = getPresets();
    const overtimeString = presets[name];
    
    if (!overtimeString) {
        showStorageHint('预设不存在', 'error');
        return;
    }
    
    // Parse and apply the overtime string
    parseAndApplyOvertime(overtimeString);
    showStorageHint(`✓ 预设 "${name}" 已加载`, 'success');
}

function deletePreset() {
    const select = document.getElementById('loadSelect');
    const name = select.value;
    
    if (!name) {
        showStorageHint('请选择要删除的预设', 'error');
        return;
    }
    
    if (!confirm(`确定要删除预设 "${name}" 吗？`)) {
        return;
    }
    
    const presets = getPresets();
    delete presets[name];
    savePresets(presets);
    loadPresetList();
    
    showStorageHint(`✓ 预设 "${name}" 已删除`, 'success');
}

function showStorageHint(message, type) {
    const hint = document.getElementById('storageHint');
    hint.textContent = message;
    hint.className = 'storage-hint';
    if (type) {
        hint.classList.add(type);
    }
    
    // Reset after delay
    setTimeout(() => {
        hint.textContent = '预设保存在浏览器本地存储中';
        hint.className = 'storage-hint';
    }, 3000);
}

// Parse overtime string and apply to form
function parseAndApplyOvertime(str) {
    // Reset form first
    resetForm();
    
    // Parse the string - handle quoted values
    const params = {};
    const regex = /(\w+)=("([^"]+)"|([^,\s]+))/g;
    let match;
    
    while ((match = regex.exec(str)) !== null) {
        const key = match[1];
        const value = match[3] || match[4]; // quoted or unquoted value
        params[key] = value;
    }
    
    // Apply values to form
    
    // Core Parameters
    if (params.turn) {
        setToggleValue('turn', params.turn);
    }
    if (params.label) {
        document.getElementById('label').value = params.label;
    }
    if (params.applyCondition) {
        document.getElementById('applyCondition').value = params.applyCondition;
    }
    
    // Damage Parameters
    if (params.damageRoll) {
        document.getElementById('damageRoll').value = params.damageRoll;
    }
    if (params.damageType) {
        document.getElementById('damageType').value = params.damageType;
    }
    if (params.damageBeforeSave) {
        setToggleValue('damageBeforeSave', params.damageBeforeSave);
    }
    if (params.saveDamage) {
        document.getElementById('saveDamage').value = params.saveDamage;
    }
    
    // Save/Check Parameters
    if (params.saveDC) {
        document.getElementById('saveDC').value = params.saveDC;
    }
    if (params.saveAbility) {
        // Parse abilities separated by |
        const abilities = params.saveAbility.split('|');
        abilities.forEach(ability => {
            const checkbox = document.querySelector(`input[data-group="saveAbility"][value="${ability}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }
    if (params.rollType) {
        document.getElementById('rollType').value = params.rollType;
    }
    if (params.saveMagic) {
        setToggleValue('saveMagic', params.saveMagic);
    }
    if (params.saveRemove !== undefined) {
        setToggleValue('saveRemove', params.saveRemove);
    }
    
    // Action Save Parameters
    if (params.actionSave) {
        document.getElementById('actionSave').value = params.actionSave;
    }
    
    // Display Parameters
    if (params.chatFlavor) {
        document.getElementById('chatFlavor').value = params.chatFlavor;
    }
    if (params.rollMode) {
        document.getElementById('rollMode').value = params.rollMode;
    }
    if (params.actionType) {
        document.getElementById('actionType').value = params.actionType;
    }
    
    // Advanced Parameters
    if (params.removeCondition) {
        document.getElementById('removeCondition').value = params.removeCondition;
    }
    if (params.itemName) {
        document.getElementById('itemName').value = params.itemName;
    }
    if (params.macro) {
        document.getElementById('macro').value = params.macro;
    }
    if (params.killAnim) {
        setToggleValue('killAnim', params.killAnim);
    }
    if (params.allowIncapacitated !== undefined) {
        setToggleValue('allowIncapacitated', params.allowIncapacitated);
    }
    if (params.fastForwardDamage !== undefined) {
        setToggleValue('fastForwardDamage', params.fastForwardDamage);
    }
    if (params.fastForwardAttack !== undefined) {
        setToggleValue('fastForwardAttack', params.fastForwardAttack);
    }
    
    // Regenerate output
    generateOutput();
}

function setToggleValue(targetId, value) {
    const hiddenInput = document.getElementById(targetId);
    if (!hiddenInput) return;
    
    hiddenInput.value = value;
    
    // Update toggle buttons
    const container = hiddenInput.parentElement;
    const buttons = container.querySelectorAll('.toggle-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.value === value) {
            btn.classList.add('active');
        }
    });
}

function resetForm() {
    // Reset text inputs and textareas
    document.querySelectorAll('input[type="text"], textarea').forEach(input => {
        if (input.id !== 'saveName') {
            input.value = '';
        }
    });
    
    // Reset selects to first option or default
    document.getElementById('damageType').value = 'piercing';
    document.getElementById('saveDamage').value = 'nodamage';
    document.getElementById('rollType').value = '';
    document.getElementById('actionSave').value = '';
    document.getElementById('rollMode').value = '';
    document.getElementById('actionType').value = 'other';
    
    // Reset toggles to defaults
    setToggleValue('turn', 'start');
    setToggleValue('damageBeforeSave', 'false');
    setToggleValue('saveMagic', 'false');
    setToggleValue('saveRemove', 'true');
    setToggleValue('killAnim', 'false');
    setToggleValue('allowIncapacitated', 'true');
    setToggleValue('fastForwardDamage', '');
    setToggleValue('fastForwardAttack', '');
    
    // Reset checkboxes
    document.querySelectorAll('input[data-group="saveAbility"]').forEach(cb => {
        cb.checked = false;
    });
}
