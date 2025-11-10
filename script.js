const customers = [
  {
    id: 'c1',
    name: 'Thegioididong',
    service: 'Thu & Chi',
    status: 'Execution',
    region: 'Miền Nam',
    branch: 'Hội Sở',
    pic: 'Hoàng Phương Nhi',
    startDate: '2024-03-12',
    endDate: '2024-06-30',
    golive: '2024-06-15',
    notes: 'Tích hợp API thanh toán cho hệ thống bán lẻ.',
  },
  {
    id: 'c2',
    name: 'Viettel',
    service: 'Chi hộ',
    status: 'Planning',
    region: 'Miền Bắc',
    branch: 'Hà Nội',
    pic: 'Nguyễn Hữu Cường',
    startDate: '2024-04-01',
    endDate: '2024-07-20',
    golive: '2024-07-10',
    notes: 'Đang làm việc với đội kỹ thuật để hoàn thiện yêu cầu.',
  },
  {
    id: 'c3',
    name: 'Sabeco',
    service: 'Thu hộ',
    status: 'Initiation',
    region: 'Miền Nam',
    branch: 'Đô Thành',
    pic: 'Hoàng Phương Nhi',
    startDate: '2024-05-01',
    endDate: '2024-08-15',
    golive: '2024-08-01',
    notes: 'Chuẩn bị tài liệu pháp lý và NDA.',
  },
  {
    id: 'c4',
    name: 'Shopee',
    service: 'Thu & Chi',
    status: 'MonitorNControl',
    region: 'Miền Nam',
    branch: 'Hội Sở',
    pic: 'Nguyễn Hữu Cường',
    startDate: '2023-12-10',
    endDate: '2024-05-30',
    golive: '2024-05-20',
    notes: 'Đánh giá kết quả SIT/UAT và cập nhật dự án.',
  },
  {
    id: 'c5',
    name: 'Sendo',
    service: 'Thu hộ',
    status: 'Closure',
    region: 'Miền Nam',
    branch: 'Đô Thành',
    pic: 'Hoàng Phương Nhi',
    startDate: '2023-07-01',
    endDate: '2023-10-20',
    golive: '2023-09-28',
    notes: 'Dự án đã hoàn thành nghiệm thu.',
  },
  {
    id: 'c6',
    name: 'Momo',
    service: 'Thu & Chi',
    status: 'Execution',
    region: 'Miền Nam',
    branch: 'Hội Sở',
    pic: 'Nguyễn Hữu Cường',
    startDate: '2024-02-01',
    endDate: '2024-05-15',
    golive: '2024-05-01',
    notes: 'Kết nối hệ thống và chuẩn bị UAT.',
  },
  {
    id: 'c7',
    name: 'VNPTPay',
    service: 'Chi hộ',
    status: 'Canceled',
    region: 'Miền Bắc',
    branch: 'Hoàn Kiếm',
    pic: 'Hoàng Phương Nhi',
    startDate: '2024-01-10',
    endDate: '2024-04-10',
    golive: '2024-03-25',
    notes: 'Khách hàng yêu cầu tạm dừng hợp tác do thay đổi chiến lược.',
  },
];

const statuses = [
  'Initiation',
  'Planning',
  'Execution',
  'MonitorNControl',
  'Closure',
  'Canceled',
];

const services = ['Chi hộ', 'Thu hộ', 'Thu & Chi'];
const regions = ['Miền Nam', 'Miền Bắc'];
const branches = ['Hội Sở', 'Đô Thành', 'Hà Nội', 'Hoàn Kiếm'];
const pics = ['Hoàng Phương Nhi', 'Nguyễn Hữu Cường'];

let selectedCustomerId = null;
let currentView = 'home';

const elements = {
  pageTitle: document.getElementById('page-title'),
  pageDescription: document.getElementById('page-description'),
  pageActions: document.getElementById('page-actions'),
  homeView: document.getElementById('home-view'),
  customersView: document.getElementById('customers-view'),
  customerFormView: document.getElementById('customer-form-view'),
  reportsView: document.getElementById('reports-view'),
  toast: document.getElementById('toast'),
  cancelModal: document.getElementById('cancel-modal'),
  cancelReason: document.getElementById('cancel-reason'),
  cancelConfirm: document.getElementById('cancel-confirm'),
  cancelClose: document.getElementById('cancel-close'),
};

elements.cancelClose.addEventListener('click', () => {
  elements.cancelModal.classList.add('hidden');
});

elements.cancelModal.addEventListener('click', (event) => {
  if (event.target === elements.cancelModal) {
    elements.cancelModal.classList.add('hidden');
  }
});

const homeDescriptions = {
  home: 'Tổng quan hoạt động khách hàng doanh nghiệp.',
  customers: 'Theo dõi danh sách khách hàng và bộ lọc chi tiết.',
  customerForm: 'Nhập và điều chỉnh thông tin khách hàng.',
  reports: 'Theo dõi hiệu quả triển khai qua dashboard.',
};

const menuButtons = document.querySelectorAll('.menu-item');
menuButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    if (view === 'home') {
      showView('home');
    } else if (view === 'customers') {
      showView('customers');
    } else if (view === 'reports') {
      showView('reports');
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderCustomers();
  renderReports();
});

function showView(view, options = {}) {
  currentView = view;
  elements.pageActions.innerHTML = '';
  elements.pageDescription.textContent = homeDescriptions[view === 'customerForm' ? 'customerForm' : view];

  document.querySelectorAll('.page').forEach((page) => page.classList.add('hidden'));
  const activeMenu = view === 'customerForm' ? 'customers' : view;
  menuButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.view === activeMenu));

  switch (view) {
    case 'home':
      elements.pageTitle.textContent = 'Trang chủ';
      elements.homeView.classList.remove('hidden');
      renderHome();
      break;
    case 'customers':
      elements.pageTitle.textContent = 'Quản lý khách hàng';
      elements.customersView.classList.remove('hidden');
      renderCustomers();
      elements.pageActions.innerHTML = '<button class="btn-primary" id="add-customer">Thêm mới Khách hàng</button>';
      document.getElementById('add-customer').addEventListener('click', () => {
        openCustomerForm('create');
      });
      break;
    case 'customerForm':
      elements.pageTitle.textContent = options.mode === 'create' ? 'Tạo mới khách hàng' : options.mode === 'edit' ? 'Chỉnh sửa khách hàng' : 'Chi tiết khách hàng';
      elements.customerFormView.classList.remove('hidden');
      renderCustomerForm(options);
      break;
    case 'reports':
      elements.pageTitle.textContent = 'Báo cáo';
      elements.reportsView.classList.remove('hidden');
      renderReports();
      break;
    default:
      break;
  }
}

function renderHome() {
  const activeCustomers = customers.filter((c) => c.status !== 'Closure' && c.status !== 'Canceled');
  const implementedCustomers = customers.filter((c) => c.status === 'Closure');
  const implementingCustomers = customers.filter((c) => ['Execution', 'MonitorNControl'].includes(c.status));

  elements.homeView.innerHTML = `
    <div class="cards-grid">
      <div class="card">
        <p class="subdued">Tổng số khách hàng</p>
        <div class="value">${customers.length}</div>
      </div>
      <div class="card">
        <p class="subdued">Khách hàng đã triển khai</p>
        <div class="value">${implementedCustomers.length}</div>
      </div>
      <div class="card">
        <p class="subdued">Khách hàng đang triển khai</p>
        <div class="value">${implementingCustomers.length}</div>
      </div>
    </div>
    <div class="section">
      <h2>Các tác vụ của tôi</h2>
      <p class="subdued">Ưu tiên xử lý các khách hàng đang trong giai đoạn triển khai.</p>
      <div class="task-grid">
        ${activeCustomers
          .map((customer) => createTaskCard(customer))
          .join('') || '<div class="empty-state">Không có khách hàng cần xử lý.</div>'}
      </div>
    </div>
  `;

  document.querySelectorAll('.task-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      openCustomerDetail(id);
    });
  });
}

function createTaskCard(customer) {
  return `
    <article class="card task-card" data-id="${customer.id}">
      <div class="badge status">${formatStatus(customer.status)}</div>
      <h3>${escapeHtml(customer.name)}</h3>
      <div class="subdued">PIC: <strong>${escapeHtml(customer.pic)}</strong></div>
      <div class="badge service">${escapeHtml(customer.service)}</div>
      <div class="subdued">Ngày golive dự kiến: <strong>${formatDate(customer.golive)}</strong></div>
    </article>
  `;
}

function renderCustomers() {
  elements.customersView.innerHTML = `
    <div class="table-wrapper">
      <div class="filters" id="filter-container"></div>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Tên khách hàng</th>
              <th>Loại dịch vụ</th>
              <th>Trạng thái</th>
              <th>Miền</th>
              <th>Chi nhánh</th>
              <th>Người xử lý</th>
            </tr>
          </thead>
          <tbody id="customer-table-body">
            ${customers.map((c) => createCustomerRow(c)).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  renderFilters();
  bindTableRowClicks();
}

function createCustomerRow(customer) {
  return `
    <tr data-id="${customer.id}">
      <td>${escapeHtml(customer.name)}</td>
      <td>${escapeHtml(customer.service)}</td>
      <td>${formatStatus(customer.status)}</td>
      <td>${escapeHtml(customer.region)}</td>
      <td>${escapeHtml(customer.branch)}</td>
      <td>${escapeHtml(customer.pic)}</td>
    </tr>
  `;
}

function renderFilters() {
  const filterContainer = document.getElementById('filter-container');
  filterContainer.innerHTML = '';

  const customerWrapper = document.createElement('label');
  customerWrapper.innerHTML = `
    <span>Khách hàng</span>
    <div class="combo-search">
      <input id="filter-customer-input" list="customer-options" placeholder="Tất cả khách hàng" />
      <datalist id="customer-options">
        ${[...new Set(customers.map((c) => c.name))].map((name) => `<option value="${escapeHtml(name)}"></option>`).join('')}
      </datalist>
    </div>
  `;
  filterContainer.appendChild(customerWrapper);

  const filterDefinitions = [
    { label: 'Miền', id: 'filter-region', options: ['Tất cả', ...regions] },
    { label: 'Loại dịch vụ', id: 'filter-service', options: ['Tất cả', ...services] },
    { label: 'Trạng thái', id: 'filter-status', options: ['Tất cả', ...statuses] },
    { label: 'Người xử lý', id: 'filter-pic', options: ['Tất cả', ...pics] },
    { label: 'Chi nhánh', id: 'filter-branch', options: ['Tất cả', ...branches] },
  ];

  filterDefinitions.forEach((filter) => {
    const wrapper = document.createElement('label');
    wrapper.innerHTML = `
      <span>${filter.label}</span>
      <select id="${filter.id}">
        ${filter.options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join('')}
      </select>
    `;
    filterContainer.appendChild(wrapper);
  });

  const customerInput = document.getElementById('filter-customer-input');
  customerInput.addEventListener('input', () => applyFilters());

  filterContainer.querySelectorAll('select').forEach((select) => {
    select.addEventListener('change', () => applyFilters());
  });
}

function applyFilters() {
  const filters = {
    customer: (document.getElementById('filter-customer-input')?.value || '').trim(),
    region: document.getElementById('filter-region').value,
    service: document.getElementById('filter-service').value,
    status: document.getElementById('filter-status').value,
    pic: document.getElementById('filter-pic').value,
    branch: document.getElementById('filter-branch').value,
  };

  const filtered = customers.filter((c) => {
    return (
      (!filters.customer || c.name.toLowerCase().includes(filters.customer.toLowerCase())) &&
      (filters.region === 'Tất cả' || c.region === filters.region) &&
      (filters.service === 'Tất cả' || c.service === filters.service) &&
      (filters.status === 'Tất cả' || c.status === filters.status) &&
      (filters.pic === 'Tất cả' || c.pic === filters.pic) &&
      (filters.branch === 'Tất cả' || c.branch === filters.branch)
    );
  });

  const tbody = document.getElementById('customer-table-body');
  tbody.innerHTML = filtered.length ? filtered.map((c) => createCustomerRow(c)).join('') : '<tr><td colspan="6" class="empty-state">Không tìm thấy khách hàng phù hợp.</td></tr>';

  bindTableRowClicks();
}

function bindTableRowClicks() {
  document.querySelectorAll('#customer-table-body tr[data-id]').forEach((row) => {
    row.addEventListener('click', () => {
      const id = row.dataset.id;
      openCustomerDetail(id);
    });
  });
}

function openCustomerForm(mode, customer = null) {
  showView('customerForm', { mode, customer });
}

function renderCustomerForm({ mode, customer }) {
  const isCreateMode = mode === 'create';
  const isEditMode = mode === 'edit';
  const isViewMode = mode === 'view';

  const formData = customer || {
    name: '',
    service: services[0],
    region: regions[0],
    branch: branches[0],
    pic: pics[0],
    status: 'Initiation',
    startDate: '',
    endDate: '',
    golive: '',
    notes: '',
  };

  const pipelineSection = !isCreateMode
    ? `
    <div class="pipeline">
      <h2>Trạng thái triển khai</h2>
      <div class="pipeline-steps">
        ${statuses.map((status) => createPipelineStep(status, formData.status)).join('')}
      </div>
    </div>
  `
    : '';

  elements.customerFormView.innerHTML = `
    ${pipelineSection}
    <form id="customer-form" class="detail-card">
      <div class="form-grid">
        ${createInput('Tên khách hàng', 'name', 'text', formData.name, !isViewMode)}
        ${createSelect('Loại dịch vụ đăng ký', 'service', services, formData.service, !isViewMode)}
        ${createSelect('Miền', 'region', regions, formData.region, !isViewMode)}
        ${createSelect('Chi nhánh', 'branch', branches, formData.branch, !isViewMode)}
        ${createSelect('Người xử lý', 'pic', pics, formData.pic, !isViewMode)}
        ${createSelect('Trạng thái', 'status', statuses, formData.status, isCreateMode ? false : !isViewMode, isCreateMode)}
        ${createInput('Ngày bắt đầu', 'startDate', 'date', formData.startDate, !isViewMode)}
        ${createInput('Ngày kết thúc dự kiến', 'endDate', 'date', formData.endDate, !isViewMode)}
        ${createInput('Ngày golive dự kiến', 'golive', 'date', formData.golive, !isViewMode)}
      </div>
      <div class="form-group">
        <label for="notes">Ghi chú</label>
        ${isViewMode
          ? `<div class="notes-readonly">${formData.notes ? formatMultiline(formData.notes) : 'Không có ghi chú.'}</div>`
          : `<textarea id="notes" name="notes">${escapeHtml(formData.notes || '')}</textarea>`}
      </div>
      <div class="form-actions" id="form-actions"></div>
    </form>
  `;

  const formActions = document.getElementById('form-actions');

  if (isCreateMode) {
    formActions.innerHTML = `
      <button type="button" class="btn-secondary" id="back-to-customers">Hủy</button>
      <button type="submit" class="btn-primary">Tạo mới</button>
    `;
  } else if (isEditMode) {
    formActions.innerHTML = `
      <button type="button" class="btn-secondary" id="back-to-detail">Hủy</button>
      <button type="button" class="btn-ghost" id="cancel-project">Dừng triển khai</button>
      <button type="submit" class="btn-primary">Xác nhận</button>
    `;
  } else {
    formActions.innerHTML = `
      <button type="button" class="btn-secondary" id="back-to-list">Quay lại</button>
      <button type="button" class="btn-primary" id="edit-customer">Chỉnh sửa</button>
    `;
  }

  const form = document.getElementById('customer-form');
  if (isCreateMode || isEditMode) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const validation = validateForm(form, isCreateMode);
      if (!validation.valid) {
        showToast(validation.message, true);
        return;
      }

      if (isCreateMode) {
        const newCustomer = buildCustomerFromForm(form);
        newCustomer.id = `c${Date.now()}`;
        customers.push(newCustomer);
        showToast('Thêm mới Khách hàng thành công');
        showView('customers');
      } else if (isEditMode && selectedCustomerId) {
        const index = customers.findIndex((c) => c.id === selectedCustomerId);
        if (index >= 0) {
          customers[index] = { ...customers[index], ...buildCustomerFromForm(form, false) };
          showToast('Cập nhật Khách hàng thành công');
          openCustomerDetail(selectedCustomerId);
        }
      }
    });
  }

  bindFormActionButtons({ mode, customer });
}

function bindFormActionButtons({ mode, customer }) {
  if (mode === 'create') {
    document.getElementById('back-to-customers').addEventListener('click', () => showView('customers'));
  }

  if (mode === 'view') {
    document.getElementById('back-to-list').addEventListener('click', () => showView('customers'));
    document.getElementById('edit-customer').addEventListener('click', () => openCustomerForm('edit', customer));
  }

  if (mode === 'edit') {
    document.getElementById('back-to-detail').addEventListener('click', () => openCustomerDetail(customer.id));
    document.getElementById('cancel-project').addEventListener('click', () => {
      elements.cancelModal.classList.remove('hidden');
      elements.cancelReason.value = '';
      elements.cancelConfirm.onclick = () => {
        const reason = elements.cancelReason.value.trim();
        if (!reason) {
          showToast('Vui lòng nhập lý do dừng triển khai.', true);
          return;
        }
        const index = customers.findIndex((c) => c.id === customer.id);
        if (index >= 0) {
          customers[index] = {
            ...customers[index],
            status: 'Canceled',
            notes: customers[index].notes
              ? `${customers[index].notes}\n[Lý do dừng] ${reason}`
              : `[Lý do dừng] ${reason}`,
          };
          showToast('Cập nhật trạng thái khách hàng thành công');
          elements.cancelModal.classList.add('hidden');
          openCustomerDetail(customer.id);
        }
      };
    });
  }
}

function buildCustomerFromForm(form, isCreate = true) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const payload = {
    name: data.name.trim(),
    service: data.service,
    region: data.region,
    branch: data.branch,
    pic: data.pic,
    status: isCreate ? 'Initiation' : data.status,
    startDate: data.startDate,
    endDate: data.endDate,
    golive: data.golive,
    notes: data.notes.trim(),
  };
  return payload;
}

function validateForm(form, isCreate) {
  const requiredFields = ['name', 'service', 'region', 'branch', 'pic', 'startDate', 'endDate', 'golive'];
  for (const field of requiredFields) {
    const input = form.elements[field];
    if (!input || !input.value.trim()) {
      return { valid: false, message: `Vui lòng nhập ${input.previousElementSibling?.textContent || field}.` };
    }
  }

  const startDateValue = form.elements['startDate'].value;
  const endDateValue = form.elements['endDate'].value;
  const startDate = startDateValue ? new Date(startDateValue) : null;
  const endDate = endDateValue ? new Date(endDateValue) : null;
  if (startDate && endDate && endDate < startDate) {
    return { valid: false, message: 'Ngày kết thúc dự kiến phải lớn hơn ngày bắt đầu.' };
  }

  return { valid: true };
}

function openCustomerDetail(id) {
  selectedCustomerId = id;
  const customer = customers.find((c) => c.id === id);
  if (!customer) return;

  openCustomerForm('view', customer);
}

function createPipelineStep(status, currentStatus) {
  const phaseDetails = {
    Initiation: ['Đề xuất hợp tác', 'Project Scope', 'Contract & Legal', 'NDA', 'Virtual Account Contract'],
    Planning: ['Requirements gathering', 'Technical spec', 'Project Management Plan', 'BRD'],
    Execution: ['Connection Setup', 'Testing', 'System Integration', 'API Development', 'UAT'],
    MonitorNControl: ['SIT/UAT Results', 'Project Updates'],
    Closure: ['Acceptance Document', 'Golive Checklist', 'User Guideline'],
    Canceled: ['Lý do hủy bỏ', 'Thông báo liên quan'],
  };

  const statusIndex = statuses.indexOf(status);
  const currentIndex = statuses.indexOf(currentStatus);
  let stateClass = 'upcoming';
  let icon = '…';

  if (statusIndex < currentIndex) {
    stateClass = 'completed';
    icon = '✓';
  } else if (statusIndex === currentIndex) {
    stateClass = 'current';
    icon = '⏳';
  }

  return `
    <div class="pipeline-step ${stateClass}">
      <div class="status-icon">${icon}</div>
      <h4>${escapeHtml(formatStatus(status))}</h4>
      <ul>
        ${phaseDetails[status].map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
    </div>
  `;
}

function createInput(label, name, type, value, enabled = true) {
  return `
    <div class="form-group">
      <label for="${name}">${label}</label>
      <input type="${type}" id="${name}" name="${name}" value="${escapeHtml(value || '')}" ${enabled ? '' : 'disabled'} />
    </div>
  `;
}

function createSelect(label, name, options, selectedValue, enabled = true, locked = false) {
  const shouldDisable = locked || !enabled;
  return `
    <div class="form-group">
      <label for="${name}">${label}</label>
      <select id="${name}" name="${name}" ${shouldDisable ? 'disabled' : ''}>
        ${options
          .map((option) => `<option value="${escapeHtml(option)}" ${option === selectedValue ? 'selected' : ''}>${escapeHtml(formatStatus(option) || option)}</option>`)
          .join('')}
      </select>
    </div>
  `;
}

function formatStatus(status) {
  const mapping = {
    Initiation: 'Initiation',
    Planning: 'Planning',
    Execution: 'Execution',
    MonitorNControl: 'Monitor & Control',
    Closure: 'Closure',
    Canceled: 'Canceled',
  };
  return mapping[status] || status;
}

function formatDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN');
}

function escapeHtml(value) {
  if (value === null || value === undefined) {
    return '';
  }
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMultiline(value) {
  return escapeHtml(value).replace(/\n/g, '<br>');
}

function renderReports() {
  elements.reportsView.innerHTML = `
    <div class="report-card">
      <div class="report-filters">
        <label>
          Mốc thời gian
          <select>
            <option>Tuần</option>
            <option>Tháng</option>
            <option selected>Quý</option>
            <option>Năm</option>
          </select>
        </label>
        <label>
          Khách hàng
          <select>
            <option>Tất cả khách hàng</option>
            ${customers.map((c) => `<option>${escapeHtml(c.name)}</option>`).join('')}
          </select>
        </label>
      </div>
      <iframe title="Báo cáo Power BI" srcdoc="<style>body{font-family:Arial;background:#f8fbff;color:#1f2933;padding:24px;}h2{color:#2b6cae;} .metric{display:grid;grid-template-columns:1fr 2fr;align-items:center;margin-bottom:12px;background:#fff;border-radius:12px;padding:16px;box-shadow:0 4px 12px rgba(43,108,174,0.12);} .metric span{font-weight:bold;font-size:14px;color:#6c7a89;} .metric strong{font-size:22px;color:#2b6cae;} </style><h2>Tổng quan chỉ số</h2><div class=metric><span>Khách hàng đã triển khai</span><strong>${customers.filter((c)=>c.status==='Closure').length}</strong></div><div class=metric><span>Tổng số giao dịch</span><strong>125,430</strong></div><div class=metric><span>Tổng giá trị giao dịch</span><strong>1.245 tỷ VND</strong></div><div class=metric><span>Tổng CASA bình quân</span><strong>450 tỷ VND</strong></div>" allowfullscreen></iframe>
    </div>
  `;
}

function showToast(message, isError = false) {
  elements.toast.textContent = message;
  elements.toast.style.background = isError ? 'var(--danger)' : 'var(--primary)';
  elements.toast.classList.add('visible');
  setTimeout(() => {
    elements.toast.classList.remove('visible');
  }, 3000);
}
