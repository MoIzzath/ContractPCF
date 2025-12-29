import { IInputs, IOutputs } from "./generated/ManifestTypes";
import {
  ContractDetailsView,
  IContractDetailsProps,
} from "./ContractDetailsView";
import * as React from "react";
import { ICurrentValues } from "./types";

export class ContractDetailsPage
  implements ComponentFramework.ReactControl<IInputs, IOutputs>
{
  private notifyOutputChanged: () => void;
  private currentValues: ICurrentValues = {} as ICurrentValues;

  /**
   * Empty constructor.
   */
  constructor() {
    // Empty
  }

  /**
   * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
   * Data-set values are not initialized here, use updateView.
   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
   * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
   * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
   */
  public init(
    context: ComponentFramework.Context<IInputs>,
    notifyOutputChanged: () => void,
    state: ComponentFramework.Dictionary
  ): void {
    this.notifyOutputChanged = notifyOutputChanged;
  }

  /**
   * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
   * @returns ReactElement root react element for the control
   */
  public updateView(
    context: ComponentFramework.Context<IInputs>
  ): React.ReactElement {
    // Initialize currentValues from context only if they are not already set by user edits
    this.currentValues.contractName =
      this.currentValues.contractName ??
      context.parameters.contractName?.raw ??
      "";
    this.currentValues.alias =
      this.currentValues.alias ?? context.parameters.alias?.raw ?? "";
    this.currentValues.description =
      this.currentValues.description ??
      context.parameters.description?.raw ??
      "";
    this.currentValues.status =
      this.currentValues.status ?? context.parameters.status?.raw ?? "";
    this.currentValues.productCategory =
      this.currentValues.productCategory ??
      context.parameters.productCategory?.raw ??
      "";
    // Dates and numeric properties are typed in generated ManifestTypes.d.ts
    this.currentValues.startDate =
      this.currentValues.startDate ??
      context.parameters.startDate?.raw ??
      undefined;
    this.currentValues.endDate =
      this.currentValues.endDate ??
      context.parameters.endDate?.raw ??
      undefined;
    this.currentValues.establishmentCost =
      this.currentValues.establishmentCost ??
      context.parameters.establishmentCost?.raw ??
      undefined;
    this.currentValues.annualContractValue =
      this.currentValues.annualContractValue ??
      context.parameters.annualContractValue?.raw ??
      undefined;
    this.currentValues.totalContractValue =
      this.currentValues.totalContractValue ??
      context.parameters.totalContractValue?.raw ??
      undefined;
    this.currentValues.autoRenewal =
      this.currentValues.autoRenewal ??
      context.parameters.autoRenewal?.raw ??
      false;
    this.currentValues.cancellationNoticePeriod =
      this.currentValues.cancellationNoticePeriod ??
      context.parameters.cancellationNoticePeriod?.raw ??
      undefined;

    const props: IContractDetailsProps = {
      contractName: this.currentValues.contractName,
      alias: this.currentValues.alias,
      description: this.currentValues.description,
      status: this.currentValues.status,
      productCategory: this.currentValues.productCategory,
      startDate: this.currentValues.startDate,
      endDate: this.currentValues.endDate,
      establishmentCost: this.currentValues.establishmentCost,
      annualContractValue: this.currentValues.annualContractValue,
      totalContractValue: this.currentValues.totalContractValue,
      autoRenewal: this.currentValues.autoRenewal,
      cancellationNoticePeriod: this.currentValues.cancellationNoticePeriod,
      onFieldChange: (
        name: keyof ICurrentValues,
        value: string | number | boolean | Date | null | undefined
      ) => {
        // Narrow the assignment using a switch to keep type-safety
        switch (name) {
          case "contractName":
          case "alias":
          case "description":
          case "status":
          case "productCategory":
            this.currentValues[name] = value as string | undefined;
            break;
          case "startDate":
          case "endDate":
            this.currentValues[name] = value as Date | undefined;
            break;
          case "establishmentCost":
          case "annualContractValue":
          case "totalContractValue":
          case "cancellationNoticePeriod":
            this.currentValues[name] = value as number | null | undefined;
            break;
          case "autoRenewal":
            this.currentValues[name] = value as boolean | undefined;
            break;
          default:
            break;
        }
        if (this.notifyOutputChanged) {
          this.notifyOutputChanged();
        }
      },
    };

    return React.createElement(ContractDetailsView, props);
  }

  /**
   * It is called by the framework prior to a control receiving new data.
   * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
   */
  public getOutputs(): IOutputs {
    // Return current values to persist them back to the mapped form fields
    const outputs: IOutputs = {
      contractName: this.currentValues.contractName,
      alias: this.currentValues.alias,
      description: this.currentValues.description,
      status: this.currentValues.status,
      productCategory: this.currentValues.productCategory,
      startDate: this.currentValues.startDate,
      endDate: this.currentValues.endDate,
      establishmentCost: this.currentValues.establishmentCost ?? undefined,
      annualContractValue: this.currentValues.annualContractValue ?? undefined,
      totalContractValue: this.currentValues.totalContractValue ?? undefined,
      autoRenewal: this.currentValues.autoRenewal ?? undefined,
      cancellationNoticePeriod:
        this.currentValues.cancellationNoticePeriod ?? undefined,
    };
    return outputs;
  }

  /**
   * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
   * i.e. cancelling any pending remote calls, removing listeners, etc.
   */
  public destroy(): void {
    // Add code to cleanup control if necessary
  }
}
