import {
  CheckCircleOutlined,
  EnvironmentOutlined,
  InfoCircleOutlined,
  PlayCircleOutlined,
  PlusOutlined,
  SearchOutlined,
  UserSwitchOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Card,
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
  Tag,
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
} from '../types/domain';

const { Title, Text, Paragraph } = Typography;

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
      width: 110,
      render: (code: string, record) => (
        <button
          type="button"
          onClick={() => openDispatchDrawer(record.id)}
          className="font-mono text-xs font-semibold text-accent hover:underline"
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
          <div className="font-semibold text-text">
            {getLocalizedServiceTitle(record)}
          </div>
          <div className="text-xs text-text-muted">
            {record.customerLabel}
            {record.roomLabel ? ` · ${record.roomLabel}` : ''}
            {record.quantity && record.quantity > 1 ? ` (×${record.quantity})` : ''}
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
      width: 150,
      render: (_, record) => (
        <div className="text-xs">
          <div className="font-medium text-text">
            <EnvironmentOutlined className="mr-1 text-accent" />
            {ZONE_LABEL[record.zone][locale]}
          </div>
          <div className="text-text-muted">{record.scheduledSlot}</div>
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
      width: 150,
      render: (techId: string | null) => {
        if (!techId) {
          return <Text type="secondary" className="text-xs">{copy.bookings.unassigned}</Text>;
        }
        return <span className="text-xs font-medium text-text">{techById.get(techId)?.name ?? techId}</span>;
      },
    },
    {
      title: copy.bookings.tableColumns.actions,
      key: 'actions',
      width: 215,
      align: 'right',
      render: (_, record) => (
        <Space size="small" wrap>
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Title level={1} style={{ margin: 0, fontSize: '1.65rem' }}>
              {copy.bookings.pageTitle}
            </Title>
            <Tag color="orange" bordered={false}>
              {copy.conceptFlowLabel}
            </Tag>
          </div>
          <Paragraph type="secondary" style={{ marginBottom: 0, marginTop: 4, maxWidth: '68ch' }}>
            {copy.bookings.pageSubtitle}
          </Paragraph>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleOpenCreateModal}
          className="shrink-0"
        >
          {copy.bookings.createButton}
        </Button>
      </div>

      <Alert
        type="info"
        showIcon
        icon={<InfoCircleOutlined />}
        message={copy.disclaimer}
      />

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

      {/* Filter Toolbar */}
      <Card size="small">
        <Row gutter={[12, 12]} align="middle">
          <Col xs={24} md={10}>
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder={copy.bookings.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </Col>
          <Col xs={12} md={6}>
            <Select
              className="w-full"
              aria-label={copy.bookings.filterCategory}
              value={serviceFilter}
              onChange={(val) => dispatch(setServiceFilter(val))}
              options={[
                { label: `${copy.bookings.filterCategory}: ${copy.bookings.allOption}`, value: 'ALL' },
                { label: SERVICE_TYPE_LABEL.Installation[locale], value: 'Installation' },
                { label: SERVICE_TYPE_LABEL.Repair[locale], value: 'Repair' },
                { label: SERVICE_TYPE_LABEL.Maintenance[locale], value: 'Maintenance' },
                { label: SERVICE_TYPE_LABEL.Delivery[locale], value: 'Delivery' },
              ]}
            />
          </Col>
          <Col xs={12} md={6}>
            <Select
              className="w-full"
              aria-label={copy.bookings.filterStatus}
              value={statusFilter}
              onChange={(val) => dispatch(setStatusFilter(val))}
              options={[
                { label: `${copy.bookings.filterStatus}: ${copy.bookings.allOption}`, value: 'ALL' },
                { label: STATUS_DISPLAY.Booked[locale], value: 'Booked' },
                { label: STATUS_DISPLAY.Assigned[locale], value: 'Assigned' },
                { label: STATUS_DISPLAY['In Progress'][locale], value: 'In Progress' },
                { label: STATUS_DISPLAY.Completed[locale], value: 'Completed' },
              ]}
            />
          </Col>
          <Col xs={24} md={2}>
            <Button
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
      </Card>

      {/* Bookings Table */}
      <Card styles={{ body: { padding: 0 } }}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredBookings}
          pagination={{ pageSize: 8, hideOnSinglePage: true }}
          scroll={{ x: 860 }}
          locale={{
            emptyText: (
              <Empty description={copy.bookings.emptyOrders} />
            ),
          }}
        />
      </Card>

      {/* Technician Roster & Shift Controls */}
      <Card
        title={copy.bookings.rosterTitle}
        extra={<Text type="secondary" className="hidden text-xs sm:inline">{copy.bookings.rosterHint}</Text>}
      >
        <Row gutter={[12, 12]}>
          {technicians.map((tech) => {
            const availTagColor =
              tech.availability === 'Available'
                ? 'green'
                : tech.availability === 'On Duty'
                  ? 'blue'
                  : 'default';
            const availLabel =
              tech.availability === 'Available'
                ? copy.bookings.shiftAvailable
                : tech.availability === 'On Duty'
                  ? copy.bookings.shiftOnDuty
                  : copy.bookings.shiftOff;

            return (
              <Col xs={24} sm={12} lg={8} key={tech.id}>
                <div className="flex h-full flex-col justify-between gap-2 rounded-lg border border-border bg-surface-muted p-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-text">{tech.name}</span>
                      <Tag color={availTagColor} bordered={false} style={{ marginInlineEnd: 0 }}>
                        {availLabel}
                      </Tag>
                    </div>
                    <div className="mt-1 text-xs text-text-muted">
                      {ZONE_LABEL[tech.homeZone][locale]} · {copy.bookings.activeJobsLabel}:{' '}
                      {tech.activeJobsCount}/{tech.maxDailyJobs}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {tech.specialties.map((sp) => (
                        <Tag key={sp} style={{ fontSize: 11, marginInlineEnd: 0 }}>
                          {SERVICE_TYPE_LABEL[sp][locale]}
                        </Tag>
                      ))}
                    </div>
                  </div>
                  <Button
                    size="small"
                    onClick={() => dispatch(toggleTechnicianShift(tech.id))}
                  >
                    {tech.availability === 'Off Shift'
                      ? copy.bookings.putOnShift
                      : copy.bookings.putOffShift}
                  </Button>
                </div>
              </Col>
            );
          })}
        </Row>
      </Card>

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
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Tag color="orange" bordered={false}>
                  {copy.bookings.stepperTitle}
                </Tag>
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

            {/* Direct status advancement control */}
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
                <Space size="small">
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
                {selectedBooking.roomLabel ?? '—'} · ×{selectedBooking.quantity ?? 1}
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaDate}>
                {selectedBooking.preferredDate ?? '—'}
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaZone}>
                {ZONE_LABEL[selectedBooking.zone][locale]}
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaSlot}>
                {selectedBooking.scheduledSlot}
              </Descriptions.Item>
              <Descriptions.Item label={copy.bookings.metaNotes}>
                {selectedBooking.notes}
              </Descriptions.Item>
            </Descriptions>

            <div>
              <Title level={5} style={{ marginBottom: 4 }}>
                {copy.bookings.recommendationsTitle}
              </Title>
              <Text type="secondary" className="text-xs">
                {copy.bookings.recommendationsHint}
              </Text>
              <List
                className="mt-3"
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
                      actions={[
                        isAssignedHere ? (
                          <Tag color="green" key="assigned" style={{ marginInlineEnd: 0 }}>
                            {copy.bookings.assignedBadge}
                          </Tag>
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
                          <Space size="small" wrap>
                            <span>{rec.technician.name}</span>
                            {rec.isRecommended && (
                              <Tag color="orange" bordered={false}>
                                {copy.bookings.recommendedBadge}
                              </Tag>
                            )}
                            {!rec.eligible && (
                              <Tag color="red" bordered={false}>
                                {copy.bookings.ineligibleBadge}
                              </Tag>
                            )}
                          </Space>
                        }
                        description={
                          <div className="text-xs">
                            <div>{rec.summaryReason}</div>
                            <div className="text-text-muted">
                              {ZONE_LABEL[rec.technician.homeZone][locale]} ·{' '}
                              {rec.technician.activeJobsCount}/{rec.technician.maxDailyJobs}{' '}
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
