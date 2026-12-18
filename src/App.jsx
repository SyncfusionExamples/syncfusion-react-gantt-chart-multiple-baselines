import React from 'react';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import {
  CriticalPath,
  DayMarkers,
  Edit,
  GanttComponent,
  Inject,
  Selection,
} from '@syncfusion/ej2-react-gantt';

const taskFields = {
  id: 'TaskID',
  name: 'TaskName',
  startDate: 'StartDate',
  endDate: 'EndDate',
  duration: 'Duration',
  progress: 'Progress',
  parentID: 'ParentID',
  dependency: 'Predecessor',
  milestone: 'Milestone',
  baselineStartDate: 'BaselineStartDate',
  baselineEndDate: 'BaselineEndDate',
  baselineDuration: 'BaselineDuration',
  baselineStartDate1: 'BaselineStartDate1',
  baselineEndDate1: 'BaselineEndDate1',
  baselineDuration1: 'BaselineDuration1',
  baselineStartDate2: 'BaselineStartDate2',
  baselineEndDate2: 'BaselineEndDate2',
  baselineDuration2: 'BaselineDuration2',
};

const baselineSlots = {
  baseline1: {
    mappedStart: taskFields.baselineStartDate,
    mappedEnd: taskFields.baselineEndDate,
    mappedDuration: taskFields.baselineDuration,
    ganttDuration: 'baselineDuration',
  },
  baseline2: {
    mappedStart: taskFields.baselineStartDate1,
    mappedEnd: taskFields.baselineEndDate1,
    mappedDuration: taskFields.baselineDuration1,
    ganttDuration: 'baselineDuration1',
  },
  baseline3: {
    mappedStart: taskFields.baselineStartDate2,
    mappedEnd: taskFields.baselineEndDate2,
    mappedDuration: taskFields.baselineDuration2,
    ganttDuration: 'baselineDuration2',
  },
};

const ganttBaselineIndexes = {
  baseline1: 0,
  baseline2: 1,
  baseline3: 2,
};

const ganttBaselineNames = {
  baseline1: 'baseline0',
  baseline2: 'baseline1',
  baseline3: 'baseline2',
};

const baselineStyles = [
  {
    key: 'baseline1',
    label: 'Baseline 1',
    name: 'Original Plan',
    description: 'Original approved release schedule.',
    color: '#2563eb',
  },
  {
    key: 'baseline2',
    label: 'Baseline 2',
    name: 'Revised Plan',
    description: 'Revised schedule after scope changes.',
    color: '#f08c00',
  },
  {
    key: 'baseline3',
    label: 'Baseline 3',
    name: 'Recovery Plan',
    description: 'Recovery schedule after integration delays.',
    color: '#16a34a',
  },
];

const taskData = [
  {
    TaskID: 1,
    TaskName: 'Release plan',
    BaselineStartDate: new Date(2027, 1, 1),
    BaselineEndDate: new Date(2027, 2, 17),
    BaselineDuration: 33,
  },
  {
    TaskID: 2,
    TaskName: 'Discovery & planning',
    ParentID: 1,
    BaselineStartDate: new Date(2027, 1, 1),
    BaselineEndDate: new Date(2027, 1, 9),
    BaselineDuration: 7,
  },
  {
    TaskID: 3,
    TaskName: 'Scope and acceptance criteria',
    StartDate: new Date(2027, 1, 1),
    EndDate: new Date(2027, 1, 4),
    Duration: 4,
    Progress: 100,
    Risk: 'Low',
    ParentID: 2,
    BaselineStartDate: new Date(2027, 1, 1),
    BaselineEndDate: new Date(2027, 1, 4),
    BaselineDuration: 4,
  },
  {
    TaskID: 4,
    TaskName: 'Architecture and API sign-off',
    StartDate: new Date(2027, 1, 5),
    EndDate: new Date(2027, 1, 9),
    Duration: 3,
    Progress: 100,
    Predecessor: '3FS',
    Risk: 'Low',
    ParentID: 2,
    BaselineStartDate: new Date(2027, 1, 5),
    BaselineEndDate: new Date(2027, 1, 9),
    BaselineDuration: 3,
  },
  {
    TaskID: 5,
    TaskName: 'Build & integration',
    ParentID: 1,
    BaselineStartDate: new Date(2027, 1, 10),
    BaselineEndDate: new Date(2027, 2, 2),
    BaselineDuration: 15,
  },
  {
    TaskID: 6,
    TaskName: 'Core services implementation',
    StartDate: new Date(2027, 1, 10),
    EndDate: new Date(2027, 1, 19),
    Duration: 8,
    Progress: 70,
    Predecessor: '4FS',
    Risk: 'Medium',
    ParentID: 5,
    BaselineStartDate: new Date(2027, 1, 10),
    BaselineEndDate: new Date(2027, 1, 19),
    BaselineDuration: 8,
  },
  {
    TaskID: 7,
    TaskName: 'Client application integration',
    StartDate: new Date(2027, 1, 10),
    EndDate: new Date(2027, 1, 23),
    Duration: 10,
    Progress: 45,
    Predecessor: '4FS',
    Risk: 'High',
    ParentID: 5,
    BaselineStartDate: new Date(2027, 1, 10),
    BaselineEndDate: new Date(2027, 1, 23),
    BaselineDuration: 10,
  },
  {
    TaskID: 8,
    TaskName: 'Data migration rehearsal',
    StartDate: new Date(2027, 1, 24),
    EndDate: new Date(2027, 2, 2),
    Duration: 5,
    Progress: 20,
    Predecessor: '6FS,7FS',
    Risk: 'Medium',
    ParentID: 5,
    BaselineStartDate: new Date(2027, 1, 24),
    BaselineEndDate: new Date(2027, 2, 2),
    BaselineDuration: 5,
  },
  {
    TaskID: 9,
    TaskName: 'Quality & security',
    ParentID: 1,
    BaselineStartDate: new Date(2027, 1, 22),
    BaselineEndDate: new Date(2027, 2, 12),
    BaselineDuration: 15,
  },
  {
    TaskID: 10,
    TaskName: 'End-to-end integration tests',
    StartDate: new Date(2027, 2, 3),
    EndDate: new Date(2027, 2, 9),
    Duration: 5,
    Progress: 15,
    Predecessor: '8FS',
    Risk: 'High',
    ParentID: 9,
    BaselineStartDate: new Date(2027, 2, 3),
    BaselineEndDate: new Date(2027, 2, 9),
    BaselineDuration: 5,
  },
  {
    TaskID: 11,
    TaskName: 'Security review & remediation',
    StartDate: new Date(2027, 1, 22),
    EndDate: new Date(2027, 1, 25),
    Duration: 4,
    Progress: 0,
    Predecessor: '6FS',
    Risk: 'Low',
    ParentID: 9,
    BaselineStartDate: new Date(2027, 1, 22),
    BaselineEndDate: new Date(2027, 1, 25),
    BaselineDuration: 4,
  },
  {
    TaskID: 12,
    TaskName: 'Regression and performance suite',
    StartDate: new Date(2027, 2, 10),
    EndDate: new Date(2027, 2, 12),
    Duration: 3,
    Progress: 0,
    Predecessor: '10FS,11FS',
    Risk: 'Medium',
    ParentID: 9,
    BaselineStartDate: new Date(2027, 2, 10),
    BaselineEndDate: new Date(2027, 2, 12),
    BaselineDuration: 3,
  },
  {
    TaskID: 13,
    TaskName: 'Release readiness',
    ParentID: 1,
    BaselineStartDate: new Date(2027, 2, 15),
    BaselineEndDate: new Date(2027, 2, 17),
    BaselineDuration: 3,
  },
  {
    TaskID: 14,
    TaskName: 'Staging rollout & approval',
    StartDate: new Date(2027, 2, 15),
    EndDate: new Date(2027, 2, 17),
    Duration: 3,
    Progress: 0,
    Predecessor: '12FS',
    Risk: 'Low',
    ParentID: 13,
    BaselineStartDate: new Date(2027, 2, 15),
    BaselineEndDate: new Date(2027, 2, 17),
    BaselineDuration: 3,
  },
  {
    TaskID: 15,
    TaskName: 'Production release',
    StartDate: new Date(2027, 2, 18),
    EndDate: new Date(2027, 2, 18),
    Duration: 0,
    Progress: 0,
    Predecessor: '14FS',
    Risk: 'Low',
    ParentID: 13,
    Milestone: true,
    BaselineStartDate: new Date(2027, 2, 17),
    BaselineEndDate: new Date(2027, 2, 17),
    BaselineDuration: 0,
  },
];

const riskCellTemplate = (row) => (
  <span className={`risk-pill risk-${String(row.Risk || 'low').toLowerCase()}`}>
    <span className="risk-dot" aria-hidden="true" />
    {row.Risk || '—'}
  </span>
);

const columns = [
  { field: 'TaskID', headerText: 'ID', visible: false, isPrimaryKey: true },
  { field: 'TaskName', headerText: 'Task name', width: 260 },
  { field: 'StartDate', headerText: 'Start date', width: 106, format: 'MMM d, yyyy' },
  { field: 'EndDate', headerText: 'End date', width: 106, format: 'MMM d, yyyy' },
  { field: 'Duration', headerText: 'Duration', width: 72, textAlign: 'Right' },
  { field: 'Progress', headerText: 'Progress', width: 82, textAlign: 'Right' },
  { field: 'Risk', headerText: 'Risk', width: 84, template: riskCellTemplate },
];

function getValidDate(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function isSameDate(left, right) {
  const first = getValidDate(left);
  const second = getValidDate(right);
  return Boolean(
    first &&
    second &&
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

function verifyBaselineMatchesSchedule(gantt, baselineKey) {
  const slot = baselineSlots[baselineKey];
  if (!slot) {
    throw new Error(`Unknown baseline slot: ${baselineKey}.`);
  }

  const mismatch = gantt.flatData.map((record) => {
    const task = record.taskData;
    const schedule = record.ganttProperties;
    if (!task || !schedule?.startDate || !schedule.endDate) {
      return null;
    }

    const fields = [];
    if (!isSameDate(task[slot.mappedStart], schedule.startDate)) {
      fields.push(slot.mappedStart);
    }
    if (!isSameDate(task[slot.mappedEnd], schedule.endDate)) {
      fields.push(slot.mappedEnd);
    }
    if (Number(task[slot.mappedDuration]) !== Number(schedule[slot.ganttDuration])) {
      fields.push(
        `${slot.mappedDuration} (${task[slot.mappedDuration]} != ${schedule[slot.ganttDuration]})`,
      );
    }
    return fields.length ? { record, fields } : null;
  }).find(Boolean);

  if (mismatch) {
    const taskId = mismatch.record.ganttProperties.taskId;
    throw new Error(
      `${baselineKey} was not synchronized with task ${taskId}: ${mismatch.fields.join(', ')}.`,
    );
  }
}

function getTaskSnapshots(gantt) {
  if (!gantt || !Array.isArray(gantt.flatData) || !Array.isArray(gantt.dataSource)) {
    throw new Error('The Gantt chart data is not available for baseline capture.');
  }

  const snapshots = new Map();
  gantt.flatData.forEach((record) => {
    const taskId = record.ganttProperties.taskId;
    if (taskId === undefined || taskId === null) {
      return;
    }

    snapshots.set(String(taskId), {
      start: getValidDate(record.ganttProperties.startDate),
      end: getValidDate(record.ganttProperties.endDate),
      duration: record.ganttProperties.duration,
    });
  });

  return snapshots;
}

function createInitialPlanData() {
  return taskData.map((task) => Object.fromEntries(
    Object.entries(task).map(([key, value]) => [
      key,
      value instanceof Date ? new Date(value.getTime()) : value,
    ]),
  ));
}

function addWorkingDays(date, days) {
  const shifted = new Date(date.getTime());
  let remaining = Math.abs(days);
  const direction = Math.sign(days);
  while (remaining > 0) {
    shifted.setDate(shifted.getDate() + direction);
    if (shifted.getDay() !== 0 && shifted.getDay() !== 6) {
      remaining -= 1;
    }
  }
  return shifted;
}

function flattenTasks(value) {
  if (Array.isArray(value)) {
    return value.flatMap((item) => [
      item,
      ...(Array.isArray(item.child) ? flattenTasks(item.child) : []),
    ]);
  }
  return [];
}

function getReleaseDate(source, baselineKey) {
  const tasks = flattenTasks(source);
  const slot = baselineKey ? baselineSlots[baselineKey] : null;
  const releaseTask = tasks.find((task) => task.Milestone === true);

  if (releaseTask) {
    if (slot) {
      const baselineDate = getValidDate(releaseTask[slot.mappedEnd]);
      if (baselineDate) {
        return baselineDate;
      }
    }
    if (!baselineKey) {
      return getValidDate(releaseTask.EndDate);
    }
  }

  const dates = tasks
    .map((task) => getValidDate(baselineKey ? task[slot?.mappedEnd] : task.EndDate))
    .filter(Boolean);
  return dates.length ? new Date(Math.max(...dates.map((date) => date.getTime()))) : null;
}

function getBaselineStartDate(source, baselineKey) {
  const slot = baselineSlots[baselineKey];
  if (!slot) {
    return null;
  }
  const dates = flattenTasks(source)
    .map((task) => getValidDate(task[slot.mappedStart]))
    .filter(Boolean);
  return dates.length ? new Date(Math.min(...dates.map((date) => date.getTime()))) : null;
}

function getCurrentReleaseDate(gantt, source) {
  const releaseTask = gantt?.flatData?.find((task) => task.ganttProperties?.isMilestone);
  return getValidDate(releaseTask?.ganttProperties?.endDate) || getReleaseDate(source, null);
}

function formatDate(date) {
  return date
    ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'Not Set';
}

export default function App() {
  const ganttRef = React.useRef(null);
  const [data, setData] = React.useState(createInitialPlanData);
  const [ganttInstanceKey, setGanttInstanceKey] = React.useState(0);
  const [selectedBaseline, setSelectedBaseline] = React.useState('baseline1');
  const [baselineMeta, setBaselineMeta] = React.useState({});
  const [scenarioStage, setScenarioStage] = React.useState(0);
  const initialBaselineCaptured = React.useRef(false);
  const [, setScheduleRevision] = React.useState(0);
  const [baselineStatusMessage, setBaselineStatusMessage] = React.useState(
    'Loading Baseline 1 dates from the task data.',
  );

  const saveBaseline = (baselineKey, statusMessage) => {
    const gantt = ganttRef.current;
    if (!gantt) {
      throw new Error('The Gantt chart is not ready to capture a baseline.');
    }

    gantt.setBaseline(ganttBaselineIndexes[baselineKey]);
    verifyBaselineMatchesSchedule(gantt, baselineKey);
    const releaseDate = getReleaseDate(gantt.dataSource, baselineKey);
    if (!releaseDate) {
      throw new Error(`${baselineKey} could not be captured from the current Gantt schedule.`);
    }
    setBaselineMeta((current) => ({
      ...current,
      [baselineKey]: {
        capturedAt: new Date(),
        releaseDate,
        status: current[baselineKey]?.capturedAt ? 'Updated' : 'Captured',
      },
    }));
    setSelectedBaseline(baselineKey);
    setBaselineStatusMessage(statusMessage);
    setScheduleRevision((revision) => revision + 1);
  };

  const captureInitialBaseline = () => {
    if (initialBaselineCaptured.current) {
      return;
    }
    if (!ganttRef.current?.flatData?.length || !ganttRef.current.renderBaseline) {
      return;
    }
    try {
      const gantt = ganttRef.current;
      verifyBaselineMatchesSchedule(gantt, 'baseline1');
      const releaseDate = getReleaseDate(gantt.dataSource, 'baseline1');
      if (!releaseDate) {
        throw new Error('Baseline 1 release date is missing from the task data.');
      }
      setBaselineMeta((current) => ({
        ...current,
        baseline1: {
          capturedAt: new Date(),
          releaseDate,
          status: 'Loaded',
        },
      }));
      setBaselineStatusMessage('Baseline 1 loaded from task data and aligned with the current taskbars.');
      setScheduleRevision((revision) => revision + 1);
      initialBaselineCaptured.current = true;
    } catch (error) {
      setBaselineStatusMessage(error.message);
    }
  };

  const handleDataBound = () => {
    window.requestAnimationFrame(captureInitialBaseline);
  };

  const applyScenarioChange = (workingDays, baselineKey, statusMessage, nextStage, taskIds) => {
    try {
      const gantt = ganttRef.current;
      const snapshots = getTaskSnapshots(gantt);
      taskIds.forEach((taskId) => {
        const snapshot = snapshots.get(String(taskId));
        if (!snapshot?.start || !snapshot.end) {
          throw new Error(`Task ${taskId} does not have scheduled dates to revise.`);
        }
        gantt.updateRecordByID({
          TaskID: taskId,
          StartDate: addWorkingDays(snapshot.start, workingDays),
          EndDate: addWorkingDays(snapshot.end, workingDays),
          Duration: snapshot.duration,
        });
      });

      const baseline = baselineStyles.find((item) => item.key === baselineKey);
      if (!baseline) {
        throw new Error(`Unknown baseline slot: ${baselineKey}.`);
      }

      setSelectedBaseline(baselineKey);
      setScenarioStage(nextStage);
      setBaselineStatusMessage(
        `${statusMessage} ${baseline.label} is not captured yet. Click Capture Baseline to save this schedule.`,
      );
      setScheduleRevision((revision) => revision + 1);
    } catch (error) {
      setBaselineStatusMessage(error.message);
    }
  };

  const captureBaseline = () => {
    try {
      const baseline = baselineStyles.find((item) => item.key === selectedBaseline);
      saveBaseline(
        selectedBaseline,
        `${baseline.label} - ${baseline.name} captured successfully.`,
      );
    } catch (error) {
      setBaselineStatusMessage(error.message);
    }
  };

  const resetBaseline = () => {
    try {
      const gantt = ganttRef.current;
      if (!gantt) {
        throw new Error('The Gantt chart is not ready to reset a baseline.');
      }
      gantt.clearBaseline(ganttBaselineNames[selectedBaseline]);
      setBaselineMeta((current) => {
        const updated = { ...current };
        delete updated[selectedBaseline];
        return updated;
      });
      setScheduleRevision((revision) => revision + 1);
      const baseline = baselineStyles.find((item) => item.key === selectedBaseline);
      setBaselineStatusMessage(`${baseline.label} has been reset.`);
    } catch (error) {
      setBaselineStatusMessage(error.message);
    }
  };

  const resetDemo = () => {
    initialBaselineCaptured.current = false;
    setData(createInitialPlanData());
    setGanttInstanceKey((key) => key + 1);
    setSelectedBaseline('baseline1');
    setBaselineMeta({});
    setScenarioStage(0);
    setBaselineStatusMessage('Resetting the demo to the original approved schedule.');
  };

  const currentData = ganttRef.current?.dataSource || data;
  const originalReleaseDate = getReleaseDate(currentData, 'baseline1');
  const currentReleaseDate = getCurrentReleaseDate(ganttRef.current, currentData);
  const baselineStartDate = getBaselineStartDate(currentData, 'baseline1');
  const hasBaselineOne = Boolean(baselineMeta.baseline1?.capturedAt);
  const scheduleVariance = hasBaselineOne && originalReleaseDate && currentReleaseDate
    ? Math.round((currentReleaseDate.getTime() - originalReleaseDate.getTime()) / 86400000)
    : null;
  const baselineScheduleDays = baselineStartDate && originalReleaseDate
    ? Math.max(1, Math.round((originalReleaseDate.getTime() - baselineStartDate.getTime()) / 86400000))
    : null;
  const scheduleHealth = baselineScheduleDays && scheduleVariance !== null
    ? Math.max(0, Math.min(100, Math.round(
        ((baselineScheduleDays - Math.max(0, scheduleVariance)) / baselineScheduleDays) * 100,
      )))
    : 0;
  const selectedBaselineInfo = baselineStyles.find((baseline) => baseline.key === selectedBaseline);
  const selectedBaselineMeta = baselineMeta[selectedBaseline];
  const eventMarkers = originalReleaseDate
    ? [{ day: originalReleaseDate, label: 'Original target' }]
    : [];

  const handleTaskbarEdited = () => {
    setScheduleRevision((revision) => revision + 1);
  };

  return (
    <main className="release-app">
      <header className="topbar">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>
            <span className="brand-name">Software Release Planner</span>
            <span className="brand-subtitle">Track release schedules, manage changes, and compare approved plans.</span>
          </span>
        </div>
        <div className="project-meta" aria-label="Project information">
          <span><small>Project</small> Customer Portal v2.0</span>
          <span><small>Version</small> 2.0</span>
          <span><small>Status</small><b className="project-status">In Progress</b></span>
        </div>
      </header>

      <section className="schedule-panel" aria-labelledby="schedule-title">
        <div className="summary-grid" aria-label="Release summary">
          <article className="summary-card">
            <span className="summary-label">Original Release Date</span>
            <strong>{hasBaselineOne ? formatDate(originalReleaseDate) : 'Not Set'}</strong>
            <small>Baseline 1 release</small>
          </article>
          <article className="summary-card">
            <span className="summary-label">Current Release Date</span>
            <strong>{formatDate(currentReleaseDate)}</strong>
            <small>Latest scheduled release</small>
          </article>
          <article className="summary-card">
            <span className="summary-label">Schedule Variance</span>
            <strong className={scheduleVariance > 0 ? 'variance-delay' : scheduleVariance < 0 ? 'variance-ahead' : ''}>
              {scheduleVariance === null
                ? 'Not Set'
                : `${scheduleVariance > 0 ? '+' : ''}${scheduleVariance} Days ${scheduleVariance > 0 ? 'Delayed' : scheduleVariance < 0 ? 'Ahead' : 'On Plan'}`}
            </strong>
            <small>Compared with Baseline 1</small>
          </article>
          <article className="summary-card progress-card">
            <div>
              <span className="summary-label">Schedule Health</span>
              <strong>{scheduleHealth}% On Plan</strong>
            </div>
            <div className="progress-track" aria-label={`${scheduleHealth}% schedule health`}>
              <span style={{ width: `${scheduleHealth}%` }} />
            </div>
            <small>Based on delay against Baseline 1</small>
          </article>
        </div>

        <section className="scenario-panel" aria-labelledby="scenario-title">
          <div className="scenario-copy">
            <p className="eyebrow">Customer change simulation</p>
            <h2 id="scenario-title">See the release plan move</h2>
            <p>Apply each delivery change to the live taskbars, then capture its schedule when you are ready.</p>
          </div>
          <div className="scenario-actions">
            <button
              className="scenario-button"
              type="button"
              disabled={scenarioStage >= 1 || !baselineMeta.baseline1?.capturedAt}
              onClick={() => applyScenarioChange(
                5,
                'baseline2',
                'Architecture and API sign-off moved by 5 working days; dependent tasks were rescheduled.',
                1,
                [4],
              )}
            >
              <span className="scenario-step">01</span>
              <span>
                <strong>Apply customer scope change</strong>
                <small>+5 days on Architecture &amp; API sign-off</small>
              </span>
            </button>
            <button
              className="scenario-button"
              type="button"
              disabled={scenarioStage !== 1 || !baselineMeta.baseline2?.capturedAt}
              onClick={() => applyScenarioChange(
                3,
                'baseline3',
                'The revised delivery estimate moved affected tasks by 3 more working days.',
                2,
                [6, 7],
              )}
            >
              <span className="scenario-step">02</span>
              <span>
                <strong>Approve revised timeline</strong>
                <small>+3 working days · Then capture Baseline 3</small>
              </span>
            </button>
            <button className="scenario-reset" type="button" onClick={resetDemo}>
              Restart demo
            </button>
          </div>
        </section>

        <div className="baseline-section">
          <div className="baseline-section-heading">
            <div>
              <p className="eyebrow">Baseline management</p>
              <h2>Release Plan Baselines</h2>
            </div>
            <div className="baseline-actions">
              <DropDownListComponent
                id="baseline-select"
                cssClass="baseline-select"
                dataSource={baselineStyles}
                fields={{ text: 'label', value: 'key' }}
                value={selectedBaseline}
                width="220px"
                showClearButton={false}
                itemTemplate={(baseline) => (
                  <span className="baseline-option">
                    <span style={{ backgroundColor: baseline.color }} />
                    {baseline.label} - {baseline.name}
                  </span>
                )}
                change={(args) => setSelectedBaseline(args.value)}
              />
              <button className="primary-button" type="button" onClick={captureBaseline}>
                Capture Baseline
              </button>
              <button className="text-button" type="button" onClick={resetBaseline}>
                Reset
              </button>
            </div>
          </div>

          <div className="baseline-details">
            <div className="baseline-description">
              <span
                className="baseline-description-swatch"
                style={{ backgroundColor: selectedBaselineInfo.color }}
              />
              <div>
                <strong>{selectedBaselineInfo.label} - {selectedBaselineInfo.name}</strong>
                <p>{selectedBaselineInfo.description}</p>
              </div>
            </div>
            <div className="baseline-status">
              <span className={`capture-status ${selectedBaselineMeta ? 'captured' : ''}`}>
                {selectedBaselineMeta?.status || 'Not Captured'}
              </span>
              <span>
                Captured: {selectedBaselineMeta?.capturedAt
                  ? selectedBaselineMeta.capturedAt.toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })
                  : 'Not captured'}
              </span>
              <span>Release: {selectedBaselineMeta?.releaseDate
                ? formatDate(selectedBaselineMeta.releaseDate)
                : 'Not Set'}
              </span>
            </div>
          </div>
          <p className="baseline-status-message" role="status">{baselineStatusMessage}</p>
        </div>

        <div className="gantt-heading">
          <div>
            <p className="eyebrow">Live project plan</p>
            <h2 id="schedule-title">Release schedule &amp; baseline comparison</h2>
          </div>
          <div className="baseline-legend" aria-label="Baseline color legend">
            {baselineStyles.map((baseline) => (
              <span className="baseline-legend-item" key={baseline.key}>
                <span className="baseline-legend-swatch" style={{ backgroundColor: baseline.color }} />
                {baseline.label}
              </span>
            ))}
            <span className="baseline-legend-item">
              <span className="legend-risk-dot" />
              High risk
            </span>
          </div>
        </div>

        <GanttComponent
          key={ganttInstanceKey}
          ref={ganttRef}
          dataSource={data}
          taskFields={taskFields}
          columns={columns}
          renderBaseline={true}
          projectStartDate={new Date(2027, 1, 1)}
          projectEndDate={new Date(2027, 3, 9)}
          splitterSettings={{ position: '44%' }}
          treeColumnIndex={1}
          height="560px"
          rowHeight={55}
          taskbarHeight={26}
          highlightWeekends={true}
          timelineSettings={{
            topTier: { unit: 'Week', format: 'MMM dd' },
            bottomTier: { unit: 'Day', format: 'd' },
          }}
          editSettings={{
            allowEditing: true,
            allowTaskbarEditing: true,
          }}
          eventMarkers={eventMarkers}
          dataBound={handleDataBound}
          taskbarEdited={handleTaskbarEdited}
          actionComplete={handleTaskbarEdited}
          queryTaskbarInfo={(args) => {
            if (args.data?.Milestone) {
              args.taskbarBorderColor = '#2455a4';
              args.taskbarBgColor = '#2455a4';
              args.progressBarBgColor = '#2455a4';
              return;
            }
            if (args.data?.hasChildRecords) {
              args.taskbarBgColor = '#397c78';
              args.progressBarBgColor = '#245a57';
              args.taskbarBorderColor = '#2f6966';
              return;
            }
            if (args.data?.Risk === 'High') {
              args.taskbarBgColor = '#b74d4d';
              args.progressBarBgColor = '#7f2e2e';
              args.taskbarBorderColor = '#8d3737';
            } else if (args.data?.Risk === 'Medium') {
              args.taskbarBgColor = '#d29543';
              args.progressBarBgColor = '#9a681f';
              args.taskbarBorderColor = '#b47b2b';
            } else {
              args.taskbarBgColor = '#397c78';
              args.progressBarBgColor = '#245a57';
              args.taskbarBorderColor = '#2f6966';
            }
          }}
        >
          <Inject services={[Edit, Selection, DayMarkers]} />
        </GanttComponent>
      </section>

      <footer className="page-footer">
        <span>Use the change controls to capture each revision, or drag taskbars to explore your own schedule.</span>
      </footer>
    </main>
  );
}
