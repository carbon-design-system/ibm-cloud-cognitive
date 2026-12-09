var B=Object.defineProperty;var i=(t,a)=>B(t,"name",{value:a,configurable:!0});import{R as e,aj as H,r as g,C as v}from"./iframe-CCIKABRJ.js";import{s as P,m as A}from"./_storybook-styles-BhqIpGtk.js";import{D as h}from"./DatagridActions-CI4Lzqir.js";import{D}from"./DatagridPagination-DN2RGC8n.js";import{A as o}from"./getArgTypes-Ci8wh0IQ.js";import{D as w,u as b}from"./useDatagrid-DuOkgdqG.js";import{u as k}from"./useActionsColumn-MHlgjaiO.js";import{u as f}from"./useStickyColumn-BtXPMXHS.js";import{u as E}from"./useSelectRows-T3myZwpO.js";import{u as I}from"./useDisableSelectRows-cAZ92SwL.js";import{c as C}from"./bucket-7-DwjIZOuB.js";import{T}from"./bucket-20-peTwRkuV.js";import{a as u}from"./bucket-0-Dg5xdQ2E.js";import"./preload-helper-Cc2_yIPf.js";import"./bucket-2-DyhJ37j7.js";import"./index-vF5469ZV.js";import"./index-B_d1WBUC.js";import"./bucket-8-CoQscrFM.js";import"./bucket-21-XxcZvw2H.js";import"./MenuItem-BlD9xSGg.js";import"./Text-BGnpHef6.js";import"./defaultItemToString-DDHghiWu.js";import"./useAttachedMenu--xVexVyY.js";import"./environment-DRRHKtsv.js";import"./useControllableState-BVJ_04AK.js";import"./ComposedModal-faAeKqzz.js";import"./mergeRefs-BH0-8uDG.js";import"./index-BGxXv7Qj.js";import"./LayerContext-BQKXjR2f.js";import"./clamp-ekNJC_Xv.js";import"./isTopmostVisibleModal-ir_t5xyu.js";import"./InlineLoading-D03BY4g7.js";import"./ButtonSet-CpciK_1h.js";import"./wrapFocus-D_OEC9rG.js";import"./OverflowMenuItem-B93w6WbT.js";import"./TableToolbarSearch-tR8jcUw9.js";import"./wrapComponent-B8LU4nbd.js";import"./Search-mHwjDMK_.js";import"./useNoInteractiveChildrenForLabel-9LEF7wQN.js";import"./FormContext-DxOXjbSw.js";import"./bucket-17-Ds10TNYr.js";import"./TableToolbar-CSMaqAF5.js";import"./TableRow-CqHOWoTk.js";import"./bucket-1-D8y24xgx.js";import"./index-B94dkvkw.js";import"./index-BTMEph3-.js";import"./bucket-14-DBxPixcd.js";import"./useOutsideClick-Ch98XKy2.js";import"./Dropdown-DMkjCSJw.js";import"./downshift.esm-DFAfRguF.js";import"./inheritsLoose-CdLKJotq.js";import"./useNormalizedInputProps-dLRrXo0y.js";import"./index-DGlZ7jlu.js";import"./useFilterContext-D_KRIed3.js";import"./useIsomorphicEffect-9vviWEpJ.js";import"./bucket-6-D5IxmKZs.js";import"./bucket-16-Do2UUulO.js";import"./Pagination-w5_7fqZR.js";import"./usePreviousValue-DILcIKIR.js";import"./Select-CYNISUHE.js";import"./hasHelperText-CcJ_VphT.js";import"./SelectItem-CfUhze0V.js";import"./MultiSelect-BvanfKjW.js";import"./Checkbox-xj_wh6rC.js";import"./devtools-BLScGfdS.js";import"./ErrorEmptyState-BNLMJj97.js";import"./EmptyState-B-EdpOpD.js";import"./EmptyStateV2.deprecated-BTRSKhE9.js";import"./Link-BY_e4-xw.js";import"./ErrorIllustration-OwgVCuzW.js";import"./useId-DQ6fn1xO.js";import"./uuidv4-Fbcg8Vng.js";import"./NoDataEmptyState-wqPQA2nb.js";import"./NoDataIllustration-Ck_sVdIY.js";import"./NotFoundEmptyState-D9q3lmx1.js";import"./NotFoundIllustration-mq-BHbrQ.js";import"./index.esm-CUUM0ctN.js";import"./usePreviousValue-BM3WNSw-.js";import"./useResizeObserver--3FH3rp7.js";import"./getFocusableElements-D5asDxIQ.js";import"./index-DlON_jEx.js";import"./index-Dg4xMKdB.js";import"./props-helper-DxfzKyrr.js";import"./useClickOutside-DFqIcF3U.js";import"./AccordionItem-CVEJWK_O.js";import"./RadioButton-D6ZXK-wX.js";import"./DatePicker-Clxmh0Bs.js";import"./FormGroup-DxZRF4c6.js";import"./NumberInput-B-NcDNPp.js";import"./bucket-18-BhoiM2aA.js";import"./RadioButtonGroup-BnwQP1j4.js";import"./index-DKUXVt2i.js";import"./usePrefersReducedMotion-Cqb1b2PF.js";import"./usePresence-CRdzZmMF.js";import"./ActionSet-Ce1AIKxz.js";import"./useWindowResize-CLYJ5kz1.js";import"./TagSet-DAUfjk4q.js";import"./Tag-BGACRiL_.js";import"./DefinitionTooltip-D5AqdlVZ.js";import"./DismissibleTag-CE4LtS72.js";import"./usePortalTarget-CaJ_QTbf.js";import"./OperationalTag-BIRIcJc9.js";import"./SkeletonText-bGOSVflU.js";import"./getNodeTextContent-CjFansOq.js";import"./Icon.Skeleton-B1K2j0Ps.js";import"./TableSelectRow-B-307FW7.js";const R=i(()=>e.createElement(H,{omitCodedExample:!0,blocks:[{title:"Actions column",description:"This will add row actions (if more than two actions are provided an OverflowMenu component will be used) to the cells on the column marked with `isAction: true`. Each action button callback will include the actionId and the row object.\n- Include useActionsColumn hook\n- Add `isAction = true` to the column object in which you which to add the overflow menu actions\n- Add `rowActions = []` array to the props\n  - `rowActions[].id` for callback to identify the action is called\n  - `rowActions[].onClick(actionId: string, row: Row, event: ClickEvent)` callback on menuitem clicked. [Row properties](https://react-table.tanstack.com/docs/api/useTable#row-properties)\n  - `rowActions[].shouldHideMenuItem(row: Row)` callback to hide this menuitem. [Row properties](https://react-table.tanstack.com/docs/api/useTable#row-properties)\n  - `rowActions[].shouldDisableMenuItem(row: Row)` callback to disable this menuitem. [Row properties](https://react-table.tanstack.com/docs/api/useTable#row-properties)\n    - This will override `rowActions[].disabled` (from Carbon) because `shouldDisableMenuItem` is more specific to the row.\n  - each action object can take all the props from OverflowMenuItem props, see [carbon docs](https://react.carbondesignsystem.com/?path=/docs/components-overflowmenu--default#overflowmenu)\n        ",source:{code:`
const columns = [
  // other columns
  {
    Header: '',
    accessor: 'actions',
    isAction: true,
  },
];
const onActionClick = (actionId, row, event) => {};
const datagridState = useDatagrid(
  {
    columns,
    data,
    rowActions: [
      {
        id: 'edit',
        itemText: 'Edit',
        onClick: onActionClick,
      },
      {
        id: 'hidden',
        itemText: 'Hidden item',
        onClick: onActionClick,
        shouldHideMenuItem: () => true,
      },
      {
        id: 'delete',
        itemText: 'Delete',
        hasDivider: true,
        isDelete: true,
        onClick: onActionClick,
      },
    ],
  },
  useActionsColumn
);

return <Datagrid datagridState={datagridState} />;`}}]}),"DocsPage");R.__docgenInfo={description:"",methods:[],displayName:"DocsPage"};const{action:s}=__STORYBOOK_MODULE_ACTIONS__,Ko={title:"Deprecated/Datagrid/RowActionButtons",component:w,tags:["autodocs"],parameters:{chromatic:{disableSnapshot:!0},styles:P,docs:{page:R},layout:"fullscreen"},argTypes:{featureFlags:{table:{disable:!0}}}},S=[{Header:"Row Index",accessor:i((t,a)=>a,"accessor"),id:"rowIndex"},{Header:"First Name",accessor:"firstName"},{Header:"Last Name",accessor:"lastName"},{Header:"Age",accessor:"age",width:90},{Header:"Visits",accessor:"visits",width:100},{Header:"Someone 1",accessor:"someone1"},{Header:"Someone 2",accessor:"someone2"},{Header:"Someone 3",accessor:"someone3"}],r={gridTitle:"Data table title",gridDescription:"Additional information if needed",useDenseHeader:!1,rowActions:[{id:"edit",itemText:"Edit",icon:C,onClick:s("Clicked row action: edit")},{id:"delete",itemText:"Delete",icon:T,isDelete:!0,onClick:s("Clicked row action: delete"),align:"top-right"}]},M=i(({...t})=>{const a=e.useMemo(()=>[...S,{Header:"",accessor:"actions",isAction:!0}],[]),[n]=g.useState(A(10)),p=e.useMemo(()=>n,[n]),l=b({columns:a,data:p,initialState:{pageSize:10,pageSizes:[5,10,25,50]},DatagridActions:h,DatagridPagination:D,...t.defaultGridProps},f,k);return e.createElement(w,{datagridState:l})},"RowActionButtons"),x=i(({...t})=>e.createElement(M,{defaultGridProps:{...t}}),"RowActionButtonTemplateWrapper"),N={gridTitle:r.gridTitle,gridDescription:r.gridDescription,useDenseHeader:r.useDenseHeader,rowActions:r.rowActions},_="With row action buttons",c=x.bind({});c.storyName=_;c.argTypes={gridTitle:o.gridTitle,gridDescription:o.gridDescription,useDenseHeader:o.useDenseHeader,rowActions:o.rowActions};c.args={...N};const O=i(({...t})=>{const a=e.useMemo(()=>[...S,{Header:"",accessor:"actions",sticky:"right",isAction:!0}],[]),[n]=g.useState(A(10)),p=e.useMemo(()=>n,[n]),l=b({columns:a,data:p,initialState:{pageSize:10,pageSizes:[5,10,25,50]},DatagridActions:h,DatagridPagination:D,...t.defaultGridProps},f,k);return e.createElement(w,{datagridState:l})},"RowActionButtonsOverflow"),G=i(({...t})=>e.createElement(O,{defaultGridProps:{...t}}),"RowActionButtonOverflowTemplateWrapper"),U={gridTitle:r.gridTitle,gridDescription:r.gridDescription,useDenseHeader:r.useDenseHeader,rowActions:[{id:"edit",itemText:"Edit",icon:C,onClick:s("Clicked row action: edit")},{id:"approve",itemText:"Approve",icon:v,onClick:s("Clicked row action: approve")},{id:"delete",itemText:"Delete",icon:T,isDelete:!0,hasDivider:!0,onClick:s("Clicked row action: delete")}]},z="With many row action buttons",d=G.bind({});d.storyName=z;d.argTypes={gridTitle:o.gridTitle,gridDescription:o.gridDescription,useDenseHeader:o.useDenseHeader,rowActions:o.rowActions};d.args={...U};const W=i(({...t})=>{const a=e.useMemo(()=>[...S,{Header:"",accessor:"actions",sticky:"right",isAction:!0}],[]),[n]=g.useState(A(50)),p=e.useMemo(()=>n,[n]),l=b({columns:a,data:p,initialState:{pageSize:10,pageSizes:[5,10,25,50]},DatagridActions:h,DatagridPagination:D,endPlugins:[I],shouldDisableSelectRow:i(y=>y.id%5===0,"shouldDisableSelectRow"),...t.defaultGridProps},f,k,E);return e.createElement(w,{datagridState:l})},"RowActionButtonsBatchActions"),j=i(()=>[{label:"Duplicate",renderIcon:u,onClick:s("Clicked batch action button")},{label:"Add",renderIcon:u,onClick:s("Clicked batch action button")},{label:"Publish to catalog",renderIcon:u,onClick:s("Clicked batch action button")},{label:"Download",renderIcon:u,onClick:s("Clicked batch action button")},{label:"Delete",renderIcon:u,onClick:s("Clicked batch action button"),hasDivider:!0,kind:"danger"}],"getBatchActions"),F=i(({...t})=>e.createElement(W,{defaultGridProps:{...t}}),"RowActionButtonBatchTemplateWrapper"),L={gridTitle:r.gridTitle,gridDescription:r.gridDescription,useDenseHeader:r.useDenseHeader,rowActions:r.rowActions,toolbarBatchActions:j(),batchActions:!0},Y="With row action buttons and batch actions",m=F.bind({});m.storyName=Y;m.argTypes={gridTitle:o.gridTitle,gridDescription:o.gridDescription,useDenseHeader:o.useDenseHeader,rowActions:o.rowActions,batchActions:o.batchActions};m.args={...L};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <RowActionButtons defaultGridProps={{
    ...args
  }} />;
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <RowActionButtonsOverflow defaultGridProps={{
    ...args
  }} />;
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <RowActionButtonsBatchActions defaultGridProps={{
    ...args
  }} />;
}`,...m.parameters?.docs?.source}}};const Vo=["RowActionButtonsUsageStory","ManyRowActionButtonsUsageStory","RowActionButtonsBatchActionsUsageStory"];export{d as ManyRowActionButtonsUsageStory,m as RowActionButtonsBatchActionsUsageStory,c as RowActionButtonsUsageStory,Vo as __namedExportsOrder,Ko as default};
//# sourceMappingURL=RowActionButtons.stories-bm7522Sj.js.map
