import {
  CheckCircleOutlined,
  EnvironmentOutlined,
  PlayCircleOutlined,
  PlusOutlined,
  SearchOutlined,
  UserSwitchOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Col,
  Descriptions,
  Drawer,
  Empty,
  Form,
  Input,
  InputNumber,
  List,
  Modal,
  Row,
  Select,
  Space,
  Steps,
  Table,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookingStageTag, ServiceCategoryTag } from '../components/common/CategoryTag';
import {
  SERVICE_TYPE_LABEL,
  STATUS_DISPLAY,
  UI_COPY,
  ZONE_LABEL,
} from '../data/translations';
import { rankTechniciansForBooking } from '../lib/recommender';
import { useAppDispatch, useAppSelector } from '../store';
import {
  advanceBookingStatus,
  assignTechnician,
  clearValidationError,
  createMockBooking,
  selectBooking,
  setServiceFilter,
  setStatusFilter,
  toggleTechnicianShift,
} from '../store/sahabadSlice';
import type {
  BookingStatus,
  ServiceBooking,
  ServiceType,
  ServiceZone,
  Technician,
} from '../types/domain';

const { Text } = Typography;

const ZONES: ServiceZone[] = [
  'Zone Central',
  'Zone North',
  'Zone East',
  'Zone South',
  'Zone West',
];

const TIME_SLOTS = [
  '08:00–10:00',
  '09:00–11:00',
  '10:00–12:00',
  '13:00–15:00',
  '14:00–16:00',
  '16:00–18:00',
];

const BOOKING_STAGES: BookingStatus[] = [
  'Booked',
  'Assigned',
  'In Progress',
  'Completed',
];

interface CreateBookingFormValues {
  serviceId: string;
  customerLabel: string;
  roomLabel: string;
  quantity: number;
  preferredDate: string;
  zone: ServiceZone;
  scheduledSlot: string;
  notes?: string;
}

export function BookingsPage() {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [form] = Form.useForm<CreateBookingFormValues>();

  const locale = useAppSelector((s) => s.ui.locale);
  const {
    bookings,
    technicians,
    services,
    selectedBookingId,
    serviceFilter,
    statusFilter,
    validationError,
    actionNotice,
  } = useAppSelector((s) => s.sahabad);

  const copy = UI_COPY[locale];
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  // Pre-open booking modal if navigated via ?service=<id>
  useEffect(() => {
    const requestedServiceId = searchParams.get('service');
    if (!requestedServiceId) {
      return;
    }
    const found = services.find((s) => s.id === requestedServiceId);
    if (found) {
      form.setFieldsValue({
        serviceId: found.id,
        quantity: 1,
        preferredDate: '2026-12-28',
        zone: 'Zone Central',
        scheduledSlot: '10:00–12:00',
      });
      setCreateOpen(true);
    }
    const next = new URLSearchParams(searchParams);
    next.delete('service');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams, services, form]);

  const techById = useMemo(
    () => new Map(technicians.map((t) => [t.id, t])),
    [technicians],
  );

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (serviceFilter !== 'ALL' && b.serviceType !== serviceFilter) {
        return false;
      }
      if (statusFilter !== 'ALL' && b.status !== statusFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      const catalogItem = b.serviceId
        ? services.find((s) => s.id === b.serviceId)
        : undefined;
      return (
        b.bookingCode.toLowerCase().includes(q) ||
        b.customerLabel.toLowerCase().includes(q) ||
        (b.serviceTitle ?? '').toLowerCase().includes(q) ||
        (catalogItem?.name.id ?? '').toLowerCase().includes(q) ||
        b.notes.toLowerCase().includes(q)
      );
    });
  }, [bookings, serviceFilter, statusFilter, searchQuery, services]);

  const selectedBooking =
    bookings.find((b) => b.id === selectedBookingId) ?? bookings[0] ?? null;

  const rankedRecommendations = useMemo(() => {
    if (!selectedBooking) {
      return [];
    }
    return rankTechniciansForBooking(selectedBooking, technicians);
  }, [selectedBooking, technicians]);

  const getLocalizedServiceTitle = (booking: ServiceBooking): string => {
    if (booking.serviceId) {
      const match = services.find((s) => s.id === booking.serviceId);
      if (match) {
        return match.name[locale];
      }
    }
    return booking.serviceTitle ?? SERVICE_TYPE_LABEL[booking.serviceType][locale];
  };

  const openDispatchDrawer = (bookingId: string) => {
    dispatch(selectBooking(bookingId));
    setDrawerOpen(true);
  };

  const handleOpenCreateModal = () => {
    form.resetFields();
    form.setFieldsValue({
      serviceId: services[0]?.id ?? 'srv-wardrobe',
      quantity: 1,
      preferredDate: '2026-12-28',
      zone: 'Zone Central',
      scheduledSlot: '10:00–12:00',
    });
    setCreateOpen(true);
  };

  const handleSubmitCreate = (values: CreateBookingFormValues) => {
    const chosenService = services.find((s) => s.id === values.serviceId);
    dispatch(
      createMockBooking({
        customerLabel: values.customerLabel,
        serviceType: chosenService?.category ?? 'Installation',
        serviceId: chosenService?.id,
        serviceTitle: chosenService?.name.en,
        roomLabel: values.roomLabel,
        quantity: values.quantity,
        preferredDate: values.preferredDate,
        zone: values.zone,
        scheduledSlot: values.scheduledSlot,
        notes: values.notes ?? '',
      }),
    );
    setCreateOpen(false);
    setDrawerOpen(true);
    form.resetFields();
  };

  const stepIndexForStatus = (status: BookingStatus): number =>
    BOOKING_STAGES.indexOf(status);

  const columns: ColumnsType<ServiceBooking> = [
    {
      title: copy.bookings.tableColumns.code,
      dataIndex: 'bookingCode',
      key: 'bookingCode',
      width: 105,
      render: (code: string, record) => (
        <button
          type="button"
          onClick={() => openDispatchDrawer(record.id)}
          className="tabular-nums font-mono text-[12px] font-semibold text-accent hover:underline"
        >
          {code}
        </button>
      ),
    },
    {
      title: copy.bookings.tableColumns.service,
      key: 'service',
      render: (_, record) => (
        <div>
          <div className="text-[13px] font-semibold text-text">
            {getLocalizedServiceTitle(record)}
          </div>
          <div className="text-[11px] text-text-muted">
            {record.customerLabel}
            {record.roomLabel ? ` · ${record.roomLabel}` : ''}
            {record.quantity && record.quantity > 1 ? (
              <span className="tabular-nums font-mono"> (×{record.quantity})</span>
            ) : null}
          </div>
        </div>
      ),
    },
    {
      title: copy.bookings.tableColumns.category,
      dataIndex: 'serviceType',
      key: 'serviceType',
      width: 130,
      render: (type: ServiceType) => (
        <ServiceCategoryTag category={type} locale={locale} />
      ),
    },
    {
      title: copy.bookings.tableColumns.zone,
      key: 'zone',
      width: 145,
      render: (_, record) => (
        <div className="text-[12px]">
          <div className="font-medium text-text">
            <EnvironmentOutlined className="mr-1 text-accent" style={{ fontSize: 11 }} />
            {ZONE_LABEL[record.zone][locale]}
          </div>
          <div className="tabular-nums font-mono text-[11px] text-text-muted">
            {record.scheduledSlot}
          </div>
        </div>
      ),
    },
    {
      title: copy.bookings.tableColumns.status,
      dataIndex: 'status',
      key: 'status',
      width: 155,
      render: (status: BookingStatus) => (
        <BookingStageTag status={status} locale={locale} />
      ),
    },
    {
      title: copy.bookings.tableColumns.technician,
      dataIndex: 'assignedTechnicianId',
      key: 'technician',
      width: 140,
      render: (techId: string | null) => {
        if (!techId) {
          return (
            <Text type="secondary" style={{ fontSize: 12 }}>
              {copy.bookings.unassigned}
            </Text>
          );
        }
        return (
          <span className="text-[12px] font-medium text-text">
            {techById.get(techId)?.name ?? techId}
          </span>
        );
      },
    },
    {
      title: copy.bookings.tableColumns.actions,
      key: 'actions',
      width: 225,
      align: 'right',
      render: (_, record) => (
        <Space size={6} wrap>
          <Button
            size="small"
            icon={<UserSwitchOutlined />}
            onClick={() => openDispatchDrawer(record.id)}
          >
            {copy.bookings.inspectBtn}
          </Button>
          {record.status === 'Booked' && (
            <Button
              size="small"
              type="primary"
              onClick={() => {
                const ranked = rankTechniciansForBooking(record, technicians);
                const top = ranked.find((r) => r.isRecommended);
                if (top) {
                  dispatch(
                    assignTechnician({
                      bookingId: record.id,
                      technicianId: top.technician.id,
                    }),
                  );
                } else {
                  openDispatchDrawer(record.id);
                }
              }}
            >
              {copy.bookings.assignBtn}
            </Button>
          )}
          {record.status === 'Assigned' && (
            <Button
              size="small"
              type="primary"
              icon={<PlayCircleOutlined />}
              onClick={() => dispatch(advanceBookingStatus(record.id))}
            >
              {copy.bookings.startBtn}
            </Button>
          )}
          {record.status === 'In Progress' && (
            <Button
              size="small"
              type="primary"
              icon={<CheckCircleOutlined />}
              onClick={() => dispatch(advanceBookingStatus(record.id))}
            >
              {copy.bookings.completeBtn}
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const technicianColumns: ColumnsType<Technician> = [
    {
      title: locale === 'id' ? 'Teknisi' : 'Technician',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <span className="text-[13px] font-semibold text-text">{name}</span>
      ),
    },
    {
      title: locale === 'id' ? 'Zona Asal' : 'Home Zone',
      dataIndex: 'homeZone',
      key: 'homeZone',
      width: 140,
      render: (zone: ServiceZone) => (
        <span className="text-[12px] text-text-muted">
          {ZONE_LABEL[zone][locale]}
        </span>
      ),
    },
    {
      title: locale === 'id' ? 'Keahlian' : 'Specialties',
      dataIndex: 'specialties',
      key: 'specialties',
      render: (specialties: ServiceType[]) => (
        <div className="flex flex-wrap gap-1">
          {specialties.map((sp) => (
            <ServiceCategoryTag key={sp} category={sp} locale={locale} />
          ))}
        </div>
      ),
    },
    {
      title: copy.bookings.activeJobsLabel,
      key: 'capacity',
      width: 120,
      render: (_, tech) => (
        <span className="tabular-nums font-mono text-[12px] text-text">
          {tech.activeJobsCount} / {tech.maxDailyJobs}
        </span>
      ),
    },
    {
      title: locale === 'id' ? 'Shift' : 'Status',
      dataIndex: 'availability',
      key: 'availability',
      width: 120,
      render: (availability: Technician['availability']) => {
        const dot =
          availability === 'Available'
            ? 'var(--dot-success)'
            : availability === 'On Duty'
              ? 'var(--dot-scheduled)'
              : 'var(--dot-maint)';
        const label =
          availability === 'Available'
            ? copy.bookings.shiftAvailable
            : availability === 'On Duty'
              ? copy.bookings.shiftOnDuty
              : copy.bookings.shiftOff;
        return (
          <span
            className={
              availability === 'Off Shift'
                ? 'studio-pill studio-pill-muted'
                : 'studio-pill'
            }
          >
            <span
              className="studio-dot"
              style={{ backgroundColor: dot }}
              aria-hidden="true"
            />
            <span>{label}</span>
          </span>
        );
      },
    },
    {
      title: locale === 'id' ? 'Kontrol' : 'Control',
      key: 'control',
      width: 130,
      align: 'right',
      render: (_, tech) => (
        <Button
          size="small"
          onClick={() => dispatch(toggleTechnicianShift(tech.id))}
        >
          {tech.availability === 'Off Shift'
            ? copy.bookings.putOnShift
            : copy.bookings.putOffShift}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Flat Editorial Header */}
      <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 max-w-2xl">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <h1 className="m-0 text-[24px] font-bold leading-tight tracking-[-0.02em] text-text sm:text-[26px]">
              {copy.bookings.pageTitle}
            </h1>
            <span className="studio-pill studio-pill-muted">
              {copy.conceptFlowLabel}
            </span>
          </div>
          <p className="mb-0 mt-1 text-[13px] leading-relaxed text-text-muted">
            {copy.bookings.pageSubtitle}
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleOpenCreateModal}
          className="shrink-0"
        >
          {copy.bookings.createButton}
        </Button>
      </header>

      {/* Quiet inline disclaimer strip */}
      <div className="studio-disclaimer" role="note">
        {copy.disclaimer}
      </div>

      {/* Transient feedback alerts only */}
      {validationError && (
        <Alert
          type="error"
          showIcon
          closable
          onClose={() => dispatch(clearValidationError())}
          message={validationError}
        />
      )}

      {actionNotice && (
        <Alert type="success" showIcon message={actionNotice} />
      )}

      {/* Single Fused [Filters + Bookings Table] Container */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="border-b border-border bg-bg px-4 py-2.5">
          <Row gutter={[10, 10]} align="middle">
            <Col xs={24} md={10}>
              <Input
                allowClear
                size="small"
                prefix={<SearchOutlined className="text-text-muted" />}
                placeholder={copy.bookings.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </Col>
            <Col xs={12} md={6}>
              <Select
                size="small"
                className="w-full"
                aria-label={copy.bookings.filterCategory}
                value={serviceFilter}
                onChange={(val) => dispatch(setServiceFilter(val))}
                options={[
                  {
                    label: `${copy.bookings.filterCategory}: ${copy.bookings.allOption}`,
                    value: 'ALL',
                  },
                  {
                    label: SERVICE_TYPE_LABEL.Installation[locale],
                    value: 'Installation',
                  },
                  { label: SERVICE_TYPE_LABEL.Repair[locale], value: 'Repair' },
                  {
                    label: SERVICE_TYPE_LABEL.Maintenance[locale],
                    value: 'Maintenance',
                  },
                  {
                    label: SERVICE_TYPE_LABEL.Delivery[locale],
                    value: 'Delivery',
                  },
                ]}
              />
            </Col>
            <Col xs={12} md={5}>
              <Select
                size="small"
                className="w-full"
                aria-label={copy.bookings.filterStatus}
                value={statusFilter}
                onChange={(val) => dispatch(setStatusFilter(val))}
                options={[
                  {
                    label: `${copy.bookings.filterStatus}: ${copy.bookings.allOption}`,
                    value: 'ALL',
                  },
                  { label: STATUS_DISPLAY.Booked[locale], value: 'Booked' },
                  { label: STATUS_DISPLAY.Assigned[locale], value: 'Assigned' },
                  {
                    label: STATUS_DISPLAY['In Progress'][locale],
                    value: 'In Progress',
                  },
                  { label: STATUS_DISPLAY.Completed[locale], value: 'Completed' },
                ]}
              />
            </Col>
            <Col xs={24} md={3}>
              <Button
                size="small"
                block
                onClick={() => {
                  setSearchQuery('');
                  dispatch(setServiceFilter('ALL'));
                  dispatch(setStatusFilter('ALL'));
                }}
              >
                {copy.bookings.resetFilters}
              </Button>
            </Col>
          </Row>
        </div>

        <div className="studio-table">
          <Table
            rowKey="id"
            columns={columns}
            dataSource={filteredBookings}
            pagination={{ pageSize: 8, hideOnSinglePage: true }}
            scroll={{ x: 860 }}
            locale={{
              emptyText: <Empty description={copy.bookings.emptyOrders} />,
            }}
          />
        </div>
      </section>

      {/* Compact Technician Shift Matrix */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="flex flex-col gap-1 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="m-0 text-[14px] font-semibold text-text">
            {copy.bookings.rosterTitle}
          </h2>
          <span className="text-[11px] text-text-muted">
            {copy.bookings.rosterHint}
          </span>
        </div>
        <div className="studio-table">
          <Table
            rowKey="id"
            size="small"
            columns={technicianColumns}
            dataSource={technicians}
            pagination={false}
            scroll={{ x: 740 }}
          />
        </div>
      </section>

      {/* Order Detail & Dispatch Drawer */}
      <Drawer
        title={
          selectedBooking
            ? `${selectedBooking.bookingCode} — ${copy.bookings.drawerTitle}`
            : copy.bookings.drawerTitle
        }
        open={drawerOpen && Boolean(selectedBooking)}
        onClose={() => setDrawerOpen(false)}
        width={520}
      >
        {selectedBooking && (
          <div className="space-y-5">
            <div className="rounded-[6px] border border-border bg-bg p-3.5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="studio-pill studio-pill-muted">
                  {copy.bookings.stepperTitle}
                </span>
                <BookingStageTag status={selectedBooking.status} locale={locale} />
              </div>
              <Steps
                size="small"
                current={stepIndexForStatus(selectedBooking.status)}
                items={BOOKING_STAGES.map((st) => ({
                  title: STATUS_DISPLAY[st][locale],
                }))}
              />
            </div>

            {selectedBooking.status === 'Assigned' && (
              <Button
                type="primary"
                block
                icon={<PlayCircleOutlined />}
                onClick={() => dispatch(advanceBookingStatus(selectedBooking.id))}
              >
                {copy.bookings.startBtn}
              </Button>
            )}
            {selectedBooking.status === 'In Progress' && (
              <Button
                type="primary"
                block
                icon={<CheckCircleOutlined />}
                onClick={() => dispatch(advanceBookingStatus(selectedBooking.id))}
              >
                {copy.bookings.completeBtn}
              </Button>
            )}

            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label={copy.bookings.metaService}>
                <Space size={8}>
                  <span className="font-semibold">
                    {getLocalizedServiceTitle(selectedBooking)}
                  </span>
                  <ServiceCategoryTag
                    category={selectedBooking.serviceType}
                    locale={locale}
                  />
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaCustomer}>
                {selectedBooking.customerLabel}
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaRoomQty}>
                {selectedBooking.roomLabel ?? '—'} ·{' '}
                <span className="tabular-nums font-mono">
                  ×{selectedBooking.quantity ?? 1}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaDate}>
                <span className="tabular-nums font-mono text-[12px]">
                  {selectedBooking.preferredDate ?? '—'}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaZone}>
                {ZONE_LABEL[selectedBooking.zone][locale]}
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaSlot}>
                <span className="tabular-nums font-mono text-[12px]">
                  {selectedBooking.scheduledSlot}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaNotes}>
                {selectedBooking.notes}
              </Descriptions.Item>
            </Descriptions>

            <div>
              <h3 className="m-0 text-[13px] font-semibold text-text">
                {copy.bookings.recommendationsTitle}
              </h3>
              <p className="mb-3 mt-1 text-[11px] leading-relaxed text-text-muted">
                {copy.bookings.recommendationsHint}
              </p>
              <div className="overflow-hidden rounded-[6px] border border-border">
                <List
                  dataSource={rankedRecommendations}
                  renderItem={(rec) => {
                    const isAssignedHere =
                      selectedBooking.assignedTechnicianId === rec.technician.id;
                    const canAssign =
                      rec.eligible &&
                      !isAssignedHere &&
                      selectedBooking.status !== 'In Progress' &&
                      selectedBooking.status !== 'Completed';

                    return (
                      <List.Item
                        style={{ padding: '12px 14px' }}
                        actions={[
                          isAssignedHere ? (
                            <span
                              key="assigned"
                              className="studio-pill"
                            >
                              <span
                                className="studio-dot"
                                style={{ backgroundColor: 'var(--dot-success)' }}
                                aria-hidden="true"
                              />
                              <span>{copy.bookings.assignedBadge}</span>
                            </span>
                          ) : (
                            <Button
                              key="assign"
                              size="small"
                              type={rec.isRecommended ? 'primary' : 'default'}
                              disabled={!canAssign}
                              onClick={() =>
                                dispatch(
                                  assignTechnician({
                                    bookingId: selectedBooking.id,
                                    technicianId: rec.technician.id,
                                  }),
                                )
                              }
                            >
                              {copy.bookings.assignThisTech}
                            </Button>
                          ),
                        ]}
                      >
                        <List.Item.Meta
                          title={
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[13px] font-semibold text-text">
                                {rec.technician.name}
                              </span>
                              {rec.isRecommended && (
                                <span className="studio-pill studio-pill-accent">
                                  {copy.bookings.recommendedBadge}
                                </span>
                              )}
                              {!rec.eligible && (
                                <span className="studio-pill studio-pill-muted">
                                  <span
                                    className="studio-dot"
                                    style={{ backgroundColor: '#DC2626' }}
                                    aria-hidden="true"
                                  />
                                  <span>{copy.bookings.ineligibleBadge}</span>
                                </span>
                              )}
                            </div>
                          }
                          description={
                            <div className="mt-0.5 text-[11px] leading-snug text-text-muted">
                              <div>{rec.summaryReason}</div>
                              <div className="tabular-nums mt-0.5 font-mono">
                                {ZONE_LABEL[rec.technician.homeZone][locale]} ·{' '}
                                {rec.technician.activeJobsCount}/
                                {rec.technician.maxDailyJobs}{' '}
                                {copy.bookings.activeJobsLabel.toLowerCase()}
                              </div>
                            </div>
                          }
                        />
                      </List.Item>
                    );
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </Drawer>

      {/* Create Mock Booking Modal */}
      <Modal
        title={copy.bookings.createModalTitle}
        open={createOpen}
        onCancel={() => setCreateOpen(false)}
        onOk={() => form.submit()}
        okText={copy.bookings.formSubmit}
        cancelText={copy.bookings.formCancel}
        destroyOnHidden
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmitCreate}
          className="mt-3"
        >
          <Form.Item
            name="serviceId"
            label={copy.bookings.formService}
            rules={[{ required: true, message: copy.bookings.requiredField }]}
          >
            <Select
              options={services.map((s) => ({
                label: `${s.name[locale]} (${SERVICE_TYPE_LABEL[s.category][locale]})`,
                value: s.id,
              }))}
            />
          </Form.Item>
          <Form.Item
            name="customerLabel"
            label={copy.bookings.formCustomer}
            rules={[{ required: true, message: copy.bookings.requiredField }]}
          >
            <Input placeholder={copy.bookings.formCustomerPlaceholder} />
          </Form.Item>
          <Row gutter={12}>
            <Col span={16}>
              <Form.Item
                name="roomLabel"
                label={copy.bookings.formRoom}
                rules={[{ required: true, message: copy.bookings.requiredField }]}
              >
                <Input placeholder={copy.bookings.formRoomPlaceholder} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="quantity"
                label={copy.bookings.formQuantity}
                rules={[{ required: true, message: copy.bookings.requiredField }]}
              >
                <InputNumber min={1} max={20} className="w-full" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="preferredDate"
                label={copy.bookings.formDate}
                rules={[{ required: true, message: copy.bookings.requiredField }]}
              >
                <Input type="date" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="scheduledSlot"
                label={copy.bookings.formSlot}
                rules={[{ required: true, message: copy.bookings.requiredField }]}
              >
                <Select
                  options={TIME_SLOTS.map((slot) => ({
                    label: slot,
                    value: slot,
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="zone"
            label={copy.bookings.formZone}
            rules={[{ required: true, message: copy.bookings.requiredField }]}
          >
            <Select
              options={ZONES.map((z) => ({
                label: ZONE_LABEL[z][locale],
                value: z,
              }))}
            />
          </Form.Item>
          <Form.Item name="notes" label={copy.bookings.formNotes}>
            <Input.TextArea
              rows={2}
              placeholder={copy.bookings.formNotesPlaceholder}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
